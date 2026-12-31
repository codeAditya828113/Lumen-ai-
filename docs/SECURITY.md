# Security Architecture & Hardening Guide

This document details the concrete security controls implemented in **Lumen AI** alongside operational recommendations for public deployment. For vulnerability reporting instructions, see the root [`SECURITY.md`](../SECURITY.md).

---

## Implemented Security Controls

### 1. Server-Side Secret Isolation
- `GEMINI_API_KEY` is read strictly on the server inside `src/services/geminiClient.ts` (`process.env.GEMINI_API_KEY`).
- Attempting to initialize `getAiClient()` inside a browser context explicitly throws an error.
- `sanitizeErrorMessage()` masks potential API keys/secrets and translates upstream quota errors into safe, user-friendly messages.

### 2. Portfolio Live Access Gate (`src/serverApp.ts`)
- Live AI endpoints (`/api/research/stream`, `/api/summarize`, `/api/plagiarism`) fail closed with `403 LIVE_ACCESS_REQUIRED` unless authorized via:
  1. **Recruiter Passcode Session:** Verified server-side using SHA-256 hashing + `crypto.timingSafeEqual()`, brute-force limited to `10` attempts per `15` minutes per IP, returning an HMAC-SHA256-signed session token (`6 h` TTL, max `3` live runs).
  2. **BYOK Gemini API Key:** Sent per request via `X-Gemini-API-Key`, kept strictly in React memory (never persisted to `localStorage`/`sessionStorage`), isolated inside Node.js `AsyncLocalStorage`, and scrubbed from error output.
- If a fatal quota error occurs on the server's key, the recruiter session's `runsUsed` count is automatically refunded.

### 3. Request Validation & Payload Protection (`src/services/apiSecurity.ts`)
- Express enforces a `1mb` JSON payload ceiling and trusts only the first reverse-proxy hop (`app.set('trust proxy', 1)`).
- Strict runtime validators check:
  - Research payload types, topic length bounds (`<= 500` chars), valid `detailLevel`, feedback/clarification length bounds, and `settings.maxIterations` (`1–10`).
  - Summarize URL protocol (`http:` / `https:` only) and host integrity (blocking dangerous schemes such as `javascript:` or `data:`).
  - Plagiarism text length bounds.

### 4. Authentication & Sliding-Window Rate Limiting
- All live API endpoints require an `Authorization: Bearer <token>` header validated via `requireFirebaseAuth()` (cryptographic Firebase Admin ID token verification when configured).
- Four sliding-window rate limiters protect against burst and daily abuse:
  - Research burst: `15` requests / `5 min`
  - Research daily: `50` requests / `24 h`
  - Utility (summarize/plagiarism) burst: `30` requests / `5 min`
  - Utility daily: `100` requests / `24 h`
- Supports both in-memory (`memory`) and Cloud Firestore (`firestore`) backing stores via `RATE_LIMIT_STORE`.

### 5. Firestore Security Rules (`firestore.rules`)
- Default-deny catch-all rule (`allow read, write: if false`).
- Authenticated owner-only access on `researches/{researchId}` (`request.auth.uid == userId`).
- Explicit ID regex validation, field allowlists, data-type validation, size caps, and immutable `userId` / `createdAt` fields.

### 6. Automated Security Audit Findings (Repository Review)
During repository hardening, the codebase was scanned for hardcoded API keys, private keys, and credentials:
- **Real Secrets Found:** None.
- **Note on `src/lib/firebase.ts:79`:** Contains a non-functional dummy placeholder (`AIzaSyA00000000000000000000000000000000`) used strictly when Firebase env vars are absent so Guest Scholar mode initializes without crashing.
- **Note on `public/assets/aistudio/`:** Contains an archived export zip file left by the workspace import. Consider removing or excluding archived zips before pushing publicly so repository size remains clean and no stale files are accidentally redistributed.

---

## Production Deployment Checklist

- [ ] Set a strong, unique `RECRUITER_PASSCODE` in hosting environment secrets (do not leave the local fallback `LUMEN-DEMO-2026`).
- [ ] Set a stable, cryptographically random `SESSION_SECRET` (32+ bytes hex) so tokens remain consistent across restarts.
- [ ] Restrict your `GEMINI_API_KEY` and set billing/quota alerts in Google Cloud / AI Studio.
- [ ] Deploy `firestore.rules` and configure `RATE_LIMIT_STORE="firestore"` for multi-instance deployments.
- [ ] Rotate any credentials immediately if `.env` or service-account files are ever accidentally committed.
