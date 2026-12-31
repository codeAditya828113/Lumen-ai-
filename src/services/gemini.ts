import { auth, signInAnon, getLocalGuestId } from "../lib/firebase";
import { ResearchPaper, OperationType, AgentProgressUpdate, AgentSettings } from "../types";

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Ensures the user has an active Firebase Auth session (signing in anonymously if needed)
 * and retrieves the verified ID token for the Authorization header.
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    let currentUser = auth.currentUser;
    if (!currentUser) {
      currentUser = await signInAnon();
    }
    if (currentUser) {
      const token = await currentUser.getIdToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }
  } catch (err) {
    console.warn('Could not retrieve auth ID token for request:', err);
  }

  // If still missing token, attempt one more explicit anonymous sign-in or guest fallback
  if (!headers['Authorization']) {
    try {
      const anonUser = await signInAnon();
      if (anonUser) {
        const token = await anonUser.getIdToken(true);
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
      }
    } catch (e) {
      console.warn('Failed fallback anonymous sign-in:', e);
    }
  }

  // Ensure an authorization token is present (guest mode fallback)
  if (!headers['Authorization']) {
    headers['Authorization'] = `Bearer ${getLocalGuestId()}`;
  }

  return headers;
}

export interface LiveAccessCredentials {
  recruiterToken?: string | null;
  userApiKey?: string | null;
}

export class ApiRequestError extends Error {
  status?: number;
  code?: string;
  remainingRuns?: number;

  constructor(message: string, opts?: { status?: number; code?: string; remainingRuns?: number }) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = opts?.status;
    this.code = opts?.code;
    this.remainingRuns = opts?.remainingRuns;
  }
}

function attachAccessHeaders(headers: Record<string, string>, creds?: LiveAccessCredentials) {
  if (creds?.userApiKey && creds.userApiKey.trim()) {
    headers['X-Gemini-API-Key'] = creds.userApiKey.trim();
  } else if (creds?.recruiterToken && creds.recruiterToken.trim()) {
    headers['X-Recruiter-Token'] = creds.recruiterToken.trim();
  }
}

function parseErrorResponse(rawText: string, status: number): ApiRequestError {
  try {
    const parsed = JSON.parse(rawText);
    return new ApiRequestError(
      parsed.error || parsed.message || `Request failed with status ${status}`,
      {
        status,
        code: typeof parsed.code === 'string' ? parsed.code : undefined,
        remainingRuns: typeof parsed.remainingRuns === 'number' ? parsed.remainingRuns : undefined,
      }
    );
  } catch {
    return new ApiRequestError(rawText || `Request failed with status ${status}`, { status });
  }
}

export async function verifyRecruiterPasscode(passcode: string): Promise<{
  token: string;
  remainingRuns: number;
  maxRuns: number;
}> {
  const response = await fetch('/api/portfolio/verify-passcode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw parseErrorResponse(errText, response.status);
  }

  return response.json();
}

/**
 * Conducts research via the secure server-side SSE proxy endpoint (/api/research/stream).
 * Keeps server Gemini API keys off the client bundle completely.
 */
export async function conductResearch(
  topic: string, 
  feedback?: string, 
  detailLevel: 'brief' | 'standard' | 'detailed' = 'standard',
  analyticalLens?: string,
  onProgress?: (update: AgentProgressUpdate) => void,
  settings?: Partial<AgentSettings>,
  userClarification?: string,
  credentials?: LiveAccessCredentials,
  onRemainingRuns?: (remaining: number) => void
): Promise<Partial<ResearchPaper>> {
  const headers = await getAuthHeaders();
  if (!headers['Authorization']) {
    throw new Error('Authentication required: Unable to establish a verified session. Please check your connection.');
  }
  attachAccessHeaders(headers, credentials);

  const response = await fetch('/api/research/stream', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      topic,
      feedback,
      detailLevel,
      analyticalLens,
      settings,
      userClarification,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw parseErrorResponse(errorText, response.status);
  }

  const remainingHeader = response.headers.get('X-Recruiter-Remaining');
  if (remainingHeader !== null && onRemainingRuns) {
    const parsedRemaining = Number(remainingHeader);
    if (Number.isFinite(parsedRemaining)) {
      onRemainingRuns(parsedRemaining);
    }
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('ReadableStream is not supported in this browser.');
  }

  const decoder = new TextDecoder();
  let buffer = '';
  let finalPaper: Partial<ResearchPaper> | null = null;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split('\n\n');
    buffer = parts.pop() || '';

    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed.startsWith('data:')) continue;
      const jsonStr = trimmed.replace(/^data:\s*/, '');
      try {
        const event = JSON.parse(jsonStr);
        if (event.type === 'progress' && onProgress) {
          onProgress(event.update);
        } else if (event.type === 'complete') {
          finalPaper = event.paper;
          if (typeof event.remainingRuns === 'number' && onRemainingRuns) {
            onRemainingRuns(event.remainingRuns);
          }
        } else if (event.type === 'error') {
          if (typeof event.remainingRuns === 'number' && onRemainingRuns) {
            onRemainingRuns(event.remainingRuns);
          }
          throw new ApiRequestError(event.message || 'An error occurred during research execution.', {
            status: event.code === 'QUOTA_EXHAUSTED' ? 429 : undefined,
            code: typeof event.code === 'string' ? event.code : undefined,
            remainingRuns: typeof event.remainingRuns === 'number' ? event.remainingRuns : undefined,
          });
        }
      } catch (err: any) {
        if (err.message && !err.message.includes('JSON')) {
          throw err;
        }
      }
    }
  }

  if (buffer.trim().startsWith('data:')) {
    try {
      const event = JSON.parse(buffer.trim().replace(/^data:\s*/, ''));
      if (event.type === 'complete') {
        finalPaper = event.paper;
        if (typeof event.remainingRuns === 'number' && onRemainingRuns) {
          onRemainingRuns(event.remainingRuns);
        }
      } else if (event.type === 'error') {
        if (typeof event.remainingRuns === 'number' && onRemainingRuns) {
          onRemainingRuns(event.remainingRuns);
        }
        throw new ApiRequestError(event.message || 'An error occurred during research execution.', {
          status: event.code === 'QUOTA_EXHAUSTED' ? 429 : undefined,
          code: typeof event.code === 'string' ? event.code : undefined,
          remainingRuns: typeof event.remainingRuns === 'number' ? event.remainingRuns : undefined,
        });
      }
    } catch (err: any) {
      if (err.message && !err.message.includes('JSON')) throw err;
    }
  }

  if (!finalPaper) {
    throw new Error('Research completed but no final paper was produced.');
  }

  return finalPaper;
}

export async function summarizeMedia(
  url: string,
  credentials?: LiveAccessCredentials,
  onRemainingRuns?: (remaining: number) => void
): Promise<string> {
  const headers = await getAuthHeaders();
  if (!headers['Authorization']) {
    throw new Error('Authentication required: Unable to establish a verified session.');
  }
  attachAccessHeaders(headers, credentials);

  const response = await fetch('/api/summarize', {
    method: 'POST',
    headers,
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw parseErrorResponse(errText, response.status);
  }

  const data = await response.json();
  if (typeof data.remainingRuns === 'number' && onRemainingRuns) {
    onRemainingRuns(data.remainingRuns);
  }
  return data.summary || 'Could not summarize the content.';
}

export async function checkPlagiarism(
  text: string,
  credentials?: LiveAccessCredentials,
  onRemainingRuns?: (remaining: number) => void
): Promise<{
  plagiarized: boolean;
  aiGenerated: boolean;
  aiProbability: number;
  matches: any[];
}> {
  const headers = await getAuthHeaders();
  if (!headers['Authorization']) {
    throw new Error('Authentication required: Unable to establish a verified session.');
  }
  attachAccessHeaders(headers, credentials);

  const response = await fetch('/api/plagiarism', {
    method: 'POST',
    headers,
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw parseErrorResponse(errText, response.status);
  }

  const data = await response.json();
  if (typeof data.remainingRuns === 'number' && onRemainingRuns) {
    onRemainingRuns(data.remainingRuns);
  }
  return data;
}
