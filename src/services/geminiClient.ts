import { GoogleGenAI } from "@google/genai";
import { AsyncLocalStorage } from "node:async_hooks";

let aiClient: GoogleGenAI | null = null;
let mockAiClientInstance: any | null = null;
const requestAiClientStorage = new AsyncLocalStorage<GoogleGenAI>();

export const MODEL_FALLBACK_ORDER = [
  'gemini-3.8-flash',
  'gemini-helium',
  'gemini-3.5-flash-lite',
] as const;

const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes per exhausted/overloaded/hanging model
const DEFAULT_ATTEMPT_TIMEOUT_MS = 12_000; // 12s fail-fast per model attempt
const modelCooldownUntil = new Map<string, number>();
let groundingCooldownUntil = 0;

export function isByokRequest(): boolean {
  return Boolean(requestAiClientStorage.getStore());
}

export function isGroundingOnCooldown(): boolean {
  if (mockAiClientInstance || isByokRequest()) return false;
  return Date.now() < groundingCooldownUntil;
}

export function markGroundingCooldown(): void {
  if (mockAiClientInstance || isByokRequest()) return;
  groundingCooldownUntil = Date.now() + COOLDOWN_MS;
}

export function isQuotaError(err: any): boolean {
  if (!err) return false;
  const status = err?.status ?? err?.code;
  const msg = String(err?.message || err || '');
  return (
    status === 429 ||
    err?.code === 'RESOURCE_EXHAUSTED' ||
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    /exceeded.*quota/i.test(msg)
  );
}

export function isTransientOrQuotaError(err: any): boolean {
  if (!err) return false;
  if (isQuotaError(err)) return true;
  const status = err?.status ?? err?.code;
  const msg = String(err?.message || err || '');
  return (
    status === 503 ||
    status === 500 ||
    status === 404 ||
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('MODEL_TIMEOUT') ||
    msg.includes('DEADLINE_EXCEEDED') ||
    msg.includes('ETIMEDOUT') ||
    /high demand|overloaded|try again later|timed out/i.test(msg)
  );
}

function withAttemptTimeout<T>(promise: Promise<T>, timeoutMs: number, model: string): Promise<T> {
  // Attach noop catch to prevent unhandled rejections if the SDK call rejects after timeout
  promise.catch(() => {});
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`MODEL_TIMEOUT: ${model} did not respond within ${timeoutMs}ms`));
    }, timeoutMs);
    if (typeof (timer as any).unref === 'function') {
      (timer as any).unref();
    }
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function hasGoogleSearchTool(config: any): boolean {
  const tools = config?.tools;
  if (!Array.isArray(tools)) return false;
  return tools.some((t: any) => t && typeof t === 'object' && 'googleSearch' in t);
}

/**
 * Calls ai.models.generateContent with automatic fallback across MODEL_FALLBACK_ORDER
 * when a model hits 429 quota, 503 high demand, or hangs past its timeout.
 * - Preserves single direct call when a test mock client is installed.
 * - Isolates cooldown state from BYOK visitor requests so owner quota never blocks visitor keys.
 */
export async function generateContentWithFallback(
  ai: GoogleGenAI,
  params: { model?: string; contents: any; config?: any; timeoutMs?: number }
): Promise<any> {
  if (mockAiClientInstance) {
    return ai.models.generateContent({
      model: params.model || MODEL_FALLBACK_ORDER[0],
      contents: params.contents,
      ...(params.config ? { config: params.config } : {}),
    });
  }

  const byok = isByokRequest();
  const preferred = params.model || MODEL_FALLBACK_ORDER[0];
  const candidates = [preferred, ...MODEL_FALLBACK_ORDER.filter((m) => m !== preferred)];
  const now = Date.now();
  const usingSearch = hasGoogleSearchTool(params.config);
  const timeoutMs = params.timeoutMs ?? DEFAULT_ATTEMPT_TIMEOUT_MS;

  // Prefer models not currently in cooldown (unless all are cooling down)
  const activeCandidates = byok
    ? candidates
    : candidates.filter((m) => (modelCooldownUntil.get(m) || 0) <= now);
  const modelsToTry = activeCandidates.length > 0 ? activeCandidates : candidates;

  let lastErr: any;
  for (const model of modelsToTry) {
    try {
      const request = ai.models.generateContent({
        model,
        contents: params.contents,
        ...(params.config ? { config: params.config } : {}),
      });
      return await withAttemptTimeout(request, timeoutMs, model);
    } catch (err: any) {
      lastErr = err;
      if (usingSearch && isQuotaError(err)) {
        // Search grounding quota is project-wide; fail fast so caller falls back cleanly
        if (!byok) {
          markGroundingCooldown();
        }
        throw err;
      }
      if (isTransientOrQuotaError(err)) {
        if (!byok) {
          modelCooldownUntil.set(model, Date.now() + COOLDOWN_MS);
        }
        continue;
      }
      throw err;
    }
  }

  throw lastErr;
}

/**
 * Creates a request-scoped GoogleGenAI client for BYOK visitors.
 * Never logs or persists the supplied key.
 */
export function createScopedAiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

/**
 * Executes an async operation with a request-scoped GoogleGenAI client.
 * Guarantees complete isolation between concurrent requests.
 */
export function runWithAiClient<T>(client: GoogleGenAI, fn: () => Promise<T>): Promise<T> {
  return requestAiClientStorage.run(client, fn);
}

/**
 * Initializes and returns the shared GoogleGenAI client singleton on the server,
 * or the request-scoped BYOK client when running inside runWithAiClient().
 * Never exposes the server API key to the client bundle or browser globals.
 */
export function getAiClient(): GoogleGenAI {
  if (mockAiClientInstance) {
    return mockAiClientInstance;
  }

  const scopedClient = requestAiClientStorage.getStore();
  if (scopedClient) {
    return scopedClient;
  }

  if (typeof window !== 'undefined') {
    throw new Error(
      "Gemini AI client cannot be initialized in the browser bundle for security reasons. " +
      "Use server-side proxy endpoints (/api/research, /api/summarize, /api/plagiarism)."
    );
  }

  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is not defined in server environment variables. " +
        "Please configure GEMINI_API_KEY in your environment or Secrets panel."
      );
    }
    aiClient = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

/**
 * Allows setting a mock AI client instance for integration testing at the service boundary.
 * Prevents unnecessary API calls, quota usage, and external network costs.
 */
export function setAiClientForTesting(client: any): void {
  mockAiClientInstance = client;
}

/**
 * Resets the AI client to default initialization.
 */
export function resetAiClient(): void {
  mockAiClientInstance = null;
  aiClient = null;
  modelCooldownUntil.clear();
  groundingCooldownUntil = 0;
}
