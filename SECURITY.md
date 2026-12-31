# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **Lumen AI**, please **do not** disclose it in a public GitHub issue.

Instead, report it privately via email:
- **Email:** `Adityachoudhary828113@gmail.com`
- **Subject:** `[Security] Lumen AI — <brief summary>`

Please include:
1. A clear description of the issue and potential impact.
2. Steps or a minimal proof of concept to reproduce the behavior.
3. Affected files, endpoints, or configuration settings.

You can expect an initial acknowledgment as soon as the report is reviewed. Confirmed vulnerabilities will be prioritized for a fix and documented once safely patched.

---

## Supported Scope

This policy covers the current codebase on the default branch, including:
- Server-side Express API routes (`src/serverApp.ts`)
- Authentication, validation, and rate-limiting layers (`src/services/apiSecurity.ts`)
- Gemini proxy & BYOK request-isolation layer (`src/services/geminiClient.ts`)
- Firestore security rules (`firestore.rules`)
- Client-side access gate and session handling (`src/App.tsx`, `src/components/ui/UnlockLiveResearchModal.tsx`)

---

## Key Security Principles in This Repository

- **No Browser API Keys:** Server `GEMINI_API_KEY` stays strictly in Node.js environment variables and is never bundled into the frontend.
- **Memory-Only BYOK Keys:** Visitor-supplied Gemini API keys remain in React memory only, are transmitted over the proxy header (`X-Gemini-API-Key`), are isolated per request via `AsyncLocalStorage`, and are scrubbed from error responses.
- **Protected Portfolio Access:** Live endpoints require either a validated BYOK key or a short-lived HMAC-signed recruiter session token issued after timing-safe SHA-256 passcode verification.
- **Strict Firestore Rules:** Default-deny rules enforce owner-only reads/writes and explicit field/size limits.

For a deeper technical breakdown of controls and deployment hardening recommendations, see [`docs/SECURITY.md`](docs/SECURITY.md).
