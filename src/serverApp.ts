import 'dotenv/config';
import express from 'express';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { runResearchAgent } from './services/researchAgent';
import {
  getAiClient,
  createScopedAiClient,
  runWithAiClient,
  generateContentWithFallback,
  isGroundingOnCooldown,
  markGroundingCooldown,
  isQuotaError,
} from './services/geminiClient';
import { jsonrepair } from 'jsonrepair';
import {
  researchRateLimiter,
  utilityRateLimiter,
  dailyResearchRateLimiter,
  dailyUtilityRateLimiter,
  requireFirebaseAuth,
  validateResearchRequest,
  validateSummarizeRequest,
  validatePlagiarismRequest,
  sanitizeErrorMessage,
  HARD_LIMITS,
} from './services/apiSecurity';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Root directory is one level up from src/
const rootDir = path.resolve(__dirname, '..');
const isProd = process.env.NODE_ENV === 'production';
const PORT = parseInt(process.env.PORT || '3000', 10);

export const app = express();

app.disable('x-powered-by');

// Baseline browser security headers (avoid X-Frame-Options so preview iframes continue to work)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Block direct public downloads of workspace import archives
app.use('/assets/aistudio', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Configure trusted reverse proxies:
// In Cloud Run / GCP environments, the first proxy hop is trusted, correctly populating req.ip
// and discarding client-spoofed X-Forwarded-For headers.
app.set('trust proxy', 1);

// Enforce strict request size limits (1MB body limit prevents payload-bloat abuse)
app.use(express.json({ limit: '1mb' }));

// ----------------------------------------------------
// Portfolio Live Access Gate (Recruiter Passcode + BYOK)
// ----------------------------------------------------
const RECRUITER_MAX_RUNS = 3;
const RECRUITER_SESSION_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const PASSCODE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const PASSCODE_MAX_ATTEMPTS = 10;

const tokenSigningSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface RecruiterSessionRecord {
  runsUsed: number;
  maxRuns: number;
  expiresAt: number;
}

const recruiterSessions = new Map<string, RecruiterSessionRecord>();
const passcodeAttempts = new Map<string, number[]>();

function cleanupExpiredPortfolioMaps() {
  const now = Date.now();
  for (const [id, record] of recruiterSessions.entries()) {
    if (record.expiresAt <= now) {
      recruiterSessions.delete(id);
    }
  }
  for (const [ip, timestamps] of passcodeAttempts.entries()) {
    const recent = timestamps.filter((ts) => now - ts < PASSCODE_WINDOW_MS);
    if (recent.length === 0) {
      passcodeAttempts.delete(ip);
    } else {
      passcodeAttempts.set(ip, recent);
    }
  }
}

function getExpectedRecruiterPasscode(): string | null {
  const configured = process.env.RECRUITER_PASSCODE?.trim();
  if (configured) return configured;
  // Never accept the publicly documented dev fallback passcode in production
  if (isProd) return null;
  return 'LUMEN-DEMO-2026';
}

function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function signRecruiterToken(sessionId: string, expiresAt: number): string {
  const payload = `${sessionId}.${expiresAt}`;
  const sig = crypto.createHmac('sha256', tokenSigningSecret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyRecruiterToken(token: string): { sessionId: string; record: RecruiterSessionRecord } | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [sessionId, expiresStr, providedSig] = parts;
  if (!sessionId || !expiresStr || !providedSig) return null;

  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return null;

  const payload = `${sessionId}.${expiresStr}`;
  const expectedSig = crypto.createHmac('sha256', tokenSigningSecret).update(payload).digest('base64url');
  if (!timingSafeCompareStrings(providedSig, expectedSig)) return null;

  const record = recruiterSessions.get(sessionId);
  if (!record || record.expiresAt <= Date.now()) return null;

  return { sessionId, record };
}

type LiveAccessDecision =
  | { allowed: true; mode: 'test' | 'byok' | 'recruiter'; byokKey?: string; sessionId?: string; record?: RecruiterSessionRecord }
  | { allowed: false; status: number; code: string; error: string; remainingRuns?: number; maxRuns?: number };

function resolveLiveAccess(req: express.Request): LiveAccessDecision {
  cleanupExpiredPortfolioMaps();

  // Automated test suite runs with mocked Gemini client
  if (process.env.INSIGHTSTREAM_TEST_MODE === '1') {
    return { allowed: true, mode: 'test' };
  }

  // Option 1: Visitor-supplied BYOK Gemini API key (memory-only, scoped per request)
  const rawByokHeader = req.header('x-gemini-api-key');
  if (rawByokHeader && rawByokHeader.trim().length > 0) {
    const byokKey = rawByokHeader.trim();
    if (byokKey.length < 10 || byokKey.length > 256 || /\s/.test(byokKey)) {
      return {
        allowed: false,
        status: 400,
        code: 'INVALID_BYOK_KEY',
        error: 'The provided Gemini API key format looks invalid. Please double-check and try again.',
      };
    }
    return { allowed: true, mode: 'byok', byokKey };
  }

  // Option 2: Validated Recruiter Passcode session token (max 3 live runs per session)
  const rawRecruiterToken = req.header('x-recruiter-token');
  if (rawRecruiterToken && rawRecruiterToken.trim().length > 0) {
    const verified = verifyRecruiterToken(rawRecruiterToken.trim());
    if (!verified) {
      return {
        allowed: false,
        status: 401,
        code: 'INVALID_RECRUITER_TOKEN',
        error: 'Your recruiter session expired or is invalid. Please re-enter the passcode or use your own Gemini API key.',
      };
    }
    const remaining = Math.max(0, verified.record.maxRuns - verified.record.runsUsed);
    if (remaining <= 0) {
      return {
        allowed: false,
        status: 403,
        code: 'SESSION_CAP_REACHED',
        error: 'You have used all 3 live recruiter queries for this session. Explore the cached demos or switch to your own Gemini API key.',
        remainingRuns: 0,
        maxRuns: verified.record.maxRuns,
      };
    }
    return {
      allowed: true,
      mode: 'recruiter',
      sessionId: verified.sessionId,
      record: verified.record,
    };
  }

  // Locked by default in Portfolio Demo Mode
  return {
    allowed: false,
    status: 403,
    code: 'LIVE_ACCESS_REQUIRED',
    error: 'Live research is protected in Portfolio Demo Mode. Explore a cached sample report, enter the recruiter passcode, or provide your own Gemini API key.',
  };
}

function scrubAndSanitizeError(error: any, byokKey?: string): string {
  let msg = sanitizeErrorMessage(error);
  if (byokKey && byokKey.length > 0) {
    msg = msg.split(byokKey).join('[REDACTED]');
  }
  return msg;
}

function executeWithAccessScope<T>(access: Extract<LiveAccessDecision, { allowed: true }>, fn: () => Promise<T>): Promise<T> {
  if (access.mode === 'byok' && access.byokKey) {
    return runWithAiClient(createScopedAiClient(access.byokKey), fn);
  }
  return fn();
}

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: isProd ? 'production' : 'development',
  });
});

// Recruiter Passcode Verification Endpoint (server-side timing-safe check + brute-force limit)
app.post('/api/portfolio/verify-passcode', (req, res) => {
  cleanupExpiredPortfolioMaps();
  const clientIp = req.ip || 'unknown';
  const now = Date.now();
  const attempts = (passcodeAttempts.get(clientIp) || []).filter((ts) => now - ts < PASSCODE_WINDOW_MS);

  if (attempts.length >= PASSCODE_MAX_ATTEMPTS) {
    res.status(429).json({
      error: 'Too many passcode attempts. Please wait 15 minutes before trying again or use your own API key.',
      code: 'PASSCODE_RATE_LIMITED',
    });
    return;
  }

  const rawPasscode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!rawPasscode || rawPasscode.length > 128) {
    res.status(400).json({
      error: 'Please enter a valid access passcode.',
      code: 'MISSING_PASSCODE',
    });
    return;
  }

  const expected = getExpectedRecruiterPasscode();
  if (!expected) {
    res.status(503).json({
      error: 'Recruiter passcode access is not configured on this server. Please explore the cached demos or use your own Gemini API key.',
      code: 'PASSCODE_NOT_CONFIGURED',
    });
    return;
  }
  if (!timingSafeCompareStrings(rawPasscode, expected)) {
    attempts.push(now);
    passcodeAttempts.set(clientIp, attempts);
    res.status(401).json({
      error: 'Invalid recruiter passcode. Double-check your code or switch to "Use Your Own API Key".',
      code: 'INVALID_PASSCODE',
    });
    return;
  }

  // Successful verification clears prior failed attempts for this IP
  passcodeAttempts.delete(clientIp);
  const sessionId = crypto.randomBytes(18).toString('base64url');
  const expiresAt = now + RECRUITER_SESSION_TTL_MS;
  recruiterSessions.set(sessionId, {
    runsUsed: 0,
    maxRuns: RECRUITER_MAX_RUNS,
    expiresAt,
  });

  const token = signRecruiterToken(sessionId, expiresAt);
  res.json({
    token,
    remainingRuns: RECRUITER_MAX_RUNS,
    maxRuns: RECRUITER_MAX_RUNS,
  });
});

function isGuestFallbackToken(req: express.Request): boolean {
  const authHeader = req.headers?.authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.substring(7).trim();
  return token.startsWith('guest_') || token.startsWith('guest-') || token === 'guest-session';
}

async function authorizeAndResolveAccess(
  req: express.Request,
  res: express.Response
): Promise<{ clientId: string; access: Extract<LiveAccessDecision, { allowed: true }> } | null> {
  // 1. Cryptographic Firebase ID Token Verification
  const authResult = await requireFirebaseAuth(req);
  if (authResult.authenticated && authResult.uid) {
    // 2. Portfolio Live Access Gate (Recruiter Passcode or BYOK)
    const access = resolveLiveAccess(req);
    if (!access.allowed) {
      res.status(access.status).json({
        error: access.error,
        code: access.code,
        ...(typeof access.remainingRuns === 'number' ? { remainingRuns: access.remainingRuns } : {}),
        ...(typeof access.maxRuns === 'number' ? { maxRuns: access.maxRuns } : {}),
      });
      return null;
    }
    return { clientId: `auth_user:${authResult.uid}`, access };
  }

  // Allow local Guest Scholar visitors ONLY when they have unlocked live access
  // via a verified recruiter passcode token or their own BYOK Gemini API key.
  // Forged, expired, or malformed JWTs are strictly rejected with 401 below.
  if (isGuestFallbackToken(req)) {
    const access = resolveLiveAccess(req);
    if (access.allowed && (access.mode === 'recruiter' || access.mode === 'byok')) {
      return { clientId: `guest_ip:${req.ip || 'unknown'}`, access };
    }
    res.status(access.allowed ? 401 : access.status).json({
      error: access.allowed
        ? authResult.error || 'Unauthorized: Valid Firebase ID token is required.'
        : access.error,
      ...(access.allowed ? {} : { code: access.code }),
      ...(!access.allowed && typeof access.remainingRuns === 'number' ? { remainingRuns: access.remainingRuns } : {}),
      ...(!access.allowed && typeof access.maxRuns === 'number' ? { maxRuns: access.maxRuns } : {}),
    });
    return null;
  }

  res.status(401).json({
    error: authResult.error || 'Unauthorized: Valid Firebase ID token is required.',
  });
  return null;
}

// SSE Streaming Research Agent Endpoint
app.post('/api/research/stream', async (req, res) => {
  const authorized = await authorizeAndResolveAccess(req, res);
  if (!authorized) return;
  const { clientId, access } = authorized;

  // 3. Request Body & Full Settings Schema Validation
  const validation = validateResearchRequest(req.body);
  if (!validation.valid || !validation.sanitized) {
    res.status(400).json({ error: validation.error || 'Invalid research request parameters.' });
    return;
  }

  // 4. Per-User Burst Rate Limiting Check (5-minute sliding window)
  const rateLimit = await researchRateLimiter.check(clientId);
  if (!rateLimit.allowed) {
    res.status(429).json({
      error: 'Rate limit exceeded. You have initiated too many concurrent research cycles. Please wait a few minutes.',
      retryAfter: rateLimit.resetSeconds,
    });
    return;
  }

  // 5. Per-User Daily Request Cap Check (24-hour sliding window)
  const dailyLimit = await dailyResearchRateLimiter.check(clientId);
  if (!dailyLimit.allowed) {
    res.status(429).json({
      error: 'Daily research quota exceeded for this account. Please try again tomorrow.',
      retryAfter: dailyLimit.resetSeconds,
    });
    return;
  }

  // Consume one recruiter session run atomically after all validations pass
  let remainingRuns: number | undefined;
  if (access.mode === 'recruiter' && access.record) {
    access.record.runsUsed += 1;
    remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
    res.setHeader('X-Recruiter-Remaining', String(remainingRuns));
  }

  const { topic, feedback, detailLevel, analyticalLens, settings, userClarification } = validation.sanitized;

  // 6. Setup SSE Stream Headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  let isClientConnected = true;
  const abortController = new AbortController();

  // Enforce server-side execution timeout (hard limit prevents hung operations)
  const executionTimer = setTimeout(() => {
    if (isClientConnected && !res.writableEnded && !res.finished) {
      abortController.abort(new Error(`Research execution timed out. Operation exceeded the maximum server limit of ${HARD_LIMITS.RESEARCH_EXECUTION_TIMEOUT_MS / 1000} seconds.`));
    }
  }, HARD_LIMITS.RESEARCH_EXECUTION_TIMEOUT_MS);

  // Monitor genuine client disconnection via response lifecycle.
  // Note: We MUST NOT abort on req.on('close') because incoming request emits 'close' as soon
  // as the request POST body has been completely consumed by Express, while the response SSE stream is still active.
  // Instead, listen for res.on('close') and verify whether the response was closed prematurely (!res.writableEnded && !res.finished).
  const handleClientDisconnect = () => {
    if (!res.writableEnded && !res.finished) {
      isClientConnected = false;
      clearTimeout(executionTimer);
      abortController.abort(new Error('Client disconnected before response completed.'));
    }
  };

  res.on('close', handleClientDisconnect);

  const sendSSE = (eventObj: any) => {
    if (!isClientConnected || res.writableEnded || res.finished) return;
    try {
      res.write(`data: ${JSON.stringify(eventObj)}\n\n`);
    } catch (writeErr) {
      console.error('Error writing SSE chunk:', writeErr);
    }
  };

  try {
    const paper = await executeWithAccessScope(access, () =>
      runResearchAgent(
        {
          topic,
          feedback,
          detailLevel,
          analyticalLens,
          settings,
          userClarification,
          abortSignal: abortController.signal,
        },
        (progressUpdate) => {
          sendSSE({ type: 'progress', update: progressUpdate });
        }
      )
    );

    clearTimeout(executionTimer);
    if (!res.writableEnded && !res.finished) {
      sendSSE({
        type: 'complete',
        paper,
        ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
      });
      res.end();
    }
  } catch (error: any) {
    clearTimeout(executionTimer);
    if (!res.writableEnded && !res.finished) {
      const sanitizedMsg = scrubAndSanitizeError(error, access.byokKey);
      const isQuotaErr = error?.status === 429 || error?.code === 'RESOURCE_EXHAUSTED' || sanitizedMsg.toLowerCase().includes('quota');
      if (isQuotaErr && access.mode === 'recruiter' && access.record) {
        access.record.runsUsed = Math.max(0, access.record.runsUsed - 1);
        remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
      }
      console.warn('Server research error:', sanitizedMsg);
      sendSSE({
        type: 'error',
        message: sanitizedMsg,
        ...(isQuotaErr ? { code: 'QUOTA_EXHAUSTED' } : {}),
        ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
      });
      res.end();
    }
  }
});

// Media / URL Summarization Endpoint
app.post('/api/summarize', async (req, res) => {
  const authorized = await authorizeAndResolveAccess(req, res);
  if (!authorized) return;
  const { clientId, access } = authorized;

  // 3. Request Body Validation
  const validation = validateSummarizeRequest(req.body);
  if (!validation.valid || !validation.sanitized) {
    res.status(400).json({ error: validation.error || 'Invalid URL provided.' });
    return;
  }

  // 4. Per-User Burst Rate Limiting Check (5-minute sliding window)
  const rateLimit = await utilityRateLimiter.check(clientId);
  if (!rateLimit.allowed) {
    res.status(429).json({
      error: 'Rate limit exceeded for summarization requests. Please try again later.',
      retryAfter: rateLimit.resetSeconds,
    });
    return;
  }

  // 5. Per-User Daily Request Cap Check (24-hour sliding window)
  const dailyLimit = await dailyUtilityRateLimiter.check(clientId);
  if (!dailyLimit.allowed) {
    res.status(429).json({
      error: 'Daily utility quota exceeded for this account. Please try again tomorrow.',
      retryAfter: dailyLimit.resetSeconds,
    });
    return;
  }

  let remainingRuns: number | undefined;
  if (access.mode === 'recruiter' && access.record) {
    access.record.runsUsed += 1;
    remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
    res.setHeader('X-Recruiter-Remaining', String(remainingRuns));
  }

  const { url } = validation.sanitized;
  const prompt = `Summarize the content from this URL: ${url}. If it is a YouTube video, provide a detailed summary of the video. If it is an article, provide a summary of the main points.`;

  try {
    const response = await executeWithAccessScope(access, async () => {
      const ai = getAiClient();
      if (isGroundingOnCooldown()) {
        const quotaErr: any = new Error('You have exceeded the free tier quota for this AI model. Please try again later.');
        quotaErr.status = 429;
        throw quotaErr;
      }
      try {
        return await generateContentWithFallback(ai, {
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
      } catch (err: any) {
        if (isQuotaError(err)) markGroundingCooldown();
        throw err;
      }
    });

    res.json({
      summary: response.text || 'Could not summarize the content.',
      ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
    });
  } catch (error: any) {
    const sanitizedMsg = scrubAndSanitizeError(error, access.byokKey);
    const isQuota = isQuotaError(error) || sanitizedMsg.toLowerCase().includes('quota');
    if (isQuota && access.mode === 'recruiter' && access.record) {
      access.record.runsUsed = Math.max(0, access.record.runsUsed - 1);
      remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
    }
    console.warn('Summarization request paused:', sanitizedMsg);
    const statusCode = isQuota ? 429 : 500;
    res.status(statusCode).json({
      error: sanitizedMsg,
      ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
    });
  }
});

// Plagiarism & AI Generation Check Endpoint
app.post('/api/plagiarism', async (req, res) => {
  const authorized = await authorizeAndResolveAccess(req, res);
  if (!authorized) return;
  const { clientId, access } = authorized;

  // 3. Request Body Validation
  const validation = validatePlagiarismRequest(req.body);
  if (!validation.valid || !validation.sanitized) {
    res.status(400).json({ error: validation.error || 'Invalid plagiarism payload.' });
    return;
  }

  // 4. Per-User Burst Rate Limiting Check (5-minute sliding window)
  const rateLimit = await utilityRateLimiter.check(clientId);
  if (!rateLimit.allowed) {
    res.status(429).json({
      error: 'Rate limit exceeded for plagiarism verification. Please try again later.',
      retryAfter: rateLimit.resetSeconds,
    });
    return;
  }

  // 5. Per-User Daily Request Cap Check (24-hour sliding window)
  const dailyLimit = await dailyUtilityRateLimiter.check(clientId);
  if (!dailyLimit.allowed) {
    res.status(429).json({
      error: 'Daily utility quota exceeded for this account. Please try again tomorrow.',
      retryAfter: dailyLimit.resetSeconds,
    });
    return;
  }

  let remainingRuns: number | undefined;
  if (access.mode === 'recruiter' && access.record) {
    access.record.runsUsed += 1;
    remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
    res.setHeader('X-Recruiter-Remaining', String(remainingRuns));
  }

  const { text } = validation.sanitized;
  const prompt = `
Analyze the following text for plagiarism and for signs of being AI-generated. Provide sources if any plagiarism matches are found.
Evaluate the text for AI generation markers (e.g., lack of perplexity, repetitive sentence structures, specific vocabulary typical of LLMs).

"${text}"

Return a JSON response matching:
{
  "plagiarized": boolean,
  "aiGenerated": boolean,
  "aiProbability": number,
  "matches": [
    { "source": string, "url": string, "similarity": number, "explanation": string, "matchedText": string, "severity": "low" | "medium" | "high" }
  ]
}
`;

  try {
    let groundingFallback = false;
    const response = await executeWithAccessScope(access, async () => {
      const ai = getAiClient();
      if (!isGroundingOnCooldown()) {
        try {
          return await generateContentWithFallback(ai, {
            model: 'gemini-3.8-flash',
            contents: prompt,
            config: {
              tools: [{ googleSearch: {} }],
            },
          });
        } catch (err: any) {
          if (isQuotaError(err)) {
            markGroundingCooldown();
            groundingFallback = true;
          } else {
            throw err;
          }
        }
      } else {
        groundingFallback = true;
      }

      return generateContentWithFallback(ai, {
        model: 'gemini-3.5-flash-lite',
        contents: `${prompt}\n\nNote: Live web search is unavailable right now. Focus on evaluating AI-writing patterns and return "matches": [].`,
        config: { responseMimeType: 'application/json' },
      });
    });

    let raw = response.text || '{}';
    const match = raw.match(/```(?:json)?\s*([\s\S]*?)(?:```|$)/i);
    if (match) raw = match[1].trim();

    let result;
    try {
      result = JSON.parse(raw);
    } catch {
      result = JSON.parse(jsonrepair(raw));
    }

    res.json({
      ...result,
      ...(groundingFallback ? { note: 'Live web match search is temporarily unavailable due to API quota limits; showing AI-writing analysis only.' } : {}),
      ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
    });
  } catch (error: any) {
    const sanitizedMsg = scrubAndSanitizeError(error, access.byokKey);
    const isQuota = isQuotaError(error) || sanitizedMsg.toLowerCase().includes('quota');
    if (isQuota && access.mode === 'recruiter' && access.record) {
      access.record.runsUsed = Math.max(0, access.record.runsUsed - 1);
      remainingRuns = Math.max(0, access.record.maxRuns - access.record.runsUsed);
    }
    console.warn('Plagiarism request paused:', sanitizedMsg);
    const statusCode = isQuota ? 429 : 500;
    res.status(statusCode).json({
      error: sanitizedMsg,
      ...(typeof remainingRuns === 'number' ? { remainingRuns } : {}),
    });
  }
});

// Mount Vite in dev or serve static files in prod
export async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(rootDir, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  return new Promise<void>((resolve) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Lumen AI server active on http://0.0.0.0:${PORT} (${isProd ? 'production' : 'development'})`);
      resolve();
    });
  });
}

// Auto-start only when executed as primary entry point (not when imported for integration tests)
const isMainModule = process.argv[1] && (
  process.argv[1].endsWith('server.ts') ||
  process.argv[1].endsWith('serverApp.ts')
);

if (isMainModule && !process.env.VITEST && !process.env.INSIGHTSTREAM_TEST_MODE) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
