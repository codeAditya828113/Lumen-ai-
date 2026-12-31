# System Architecture

Lumen AI is a full-stack TypeScript application uniting a **React 19 + Vite** single-page frontend with an **Express** backend (`server.ts` → `src/serverApp.ts`) that proxies all Gemini API requests, enforces authentication and rate limits, and streams live autonomous research progress over **Server-Sent Events (SSE)**.

---

## High-Level Runtime Architecture

- **Entry point (`server.ts`)**: Universal launcher supporting `tsx server.ts` (development), `node server.ts` (Node 22 self-bootstrapping with `tsx`), and `node --import tsx server.ts`.
- **Express app (`src/serverApp.ts`)**:
  - Mounts Vite middleware in development mode; serves compiled static assets from `dist/` in production.
  - Configures `app.set('trust proxy', 1)` for Cloud Run / reverse-proxy IP resolution.
  - Caps request bodies at `1mb` (`express.json({ limit: '1mb' })`).
- **Frontend (`src/App.tsx`)**: Manages workspace views, theme styling, Portfolio Demo Mode, authentication state, SSE stream consumption, visualizations, 3D concept viewers, and document export triggers.

---

## API Surface

| Method & Endpoint | Auth & Gate | Rate Limits (Burst / Daily) | Purpose |
| :--- | :--- | :--- | :--- |
| `GET /api/health` | Public | None | Returns server health, uptime, timestamp, and environment |
| `POST /api/portfolio/verify-passcode` | Public (IP brute-force protected) | 10 attempts / 15 min per IP | Timing-safe SHA-256 check against `RECRUITER_PASSCODE`; issues HMAC-signed session token (3 live runs, 6 h TTL) |
| `POST /api/research/stream` | Firebase ID token + Live Access Gate | 15 / 5 min · 50 / 24 h | Executes `runResearchAgent()` and streams SSE progress, logs, audit results, and final report |
| `POST /api/summarize` | Firebase ID token + Live Access Gate | 30 / 5 min · 100 / 24 h | Validates URL and generates a concise summary using Gemini |
| `POST /api/plagiarism` | Firebase ID token + Live Access Gate | 30 / 5 min · 100 / 24 h | Analyzes submitted text for AI-writing markers and web-grounded similarity matches |

---

## Autonomous Research Pipeline

The orchestrator in `src/services/researchAgent.ts` executes an iterative multi-stage workflow:

```mermaid
flowchart LR
    A[Intent & Polysemy\nresearchIntent.ts] --> B{Ambiguous?}
    B -- Yes --> C[Return Clarification\nOptions to User]
    B -- No --> D[Dynamic Task Planner\nresearchPlanner.ts]
    D --> E[Tool Execution\nsearchWeb / Academic / Quantitative]
    E --> F[Evidence Extraction &\nURL Normalization]
    F --> G[Conflict Detection &\nSufficiency Evaluation]
    G -- Insufficient & iterations left --> D
    G -- Sufficient / Grounding Fallback --> H[Grounded Report\nSynthesis]
    H --> I[Integrity Review &\nAuto-Alignment Patch]
    I --> J[8-Check Research\nQuality Gate]
    J --> K[Finalize & Stream\nSSE Complete Event]
```

### Stage Details
1. **Intent Analysis (`researchIntent.ts`)**: Interprets the subject, defines the research objective, extracts constraints/temporal context, and flags materially ambiguous terms (e.g., `"RAM"`, `"Mercury"`, `"Rust"`, `"Jaguar"`).
2. **Dynamic Planning (`researchPlanner.ts`)**: Categorizes goals (conceptual vs. quantitative) and schedules prioritized tasks across types: `background`, `applications`, `risks`, `evidence`, `analysis`, `quantitative`, and `methodology`.
3. **Retrieval & Normalization (`researchTools.ts`)**:
   - Uses Gemini with Google Search grounding (`tools: [{ googleSearch: {} }]`).
   - Strips Google/Vertex redirect wrappers (`normalizeSourceUrl`) when destination URLs are safely recoverable; preserves opaque redirects with explicit warnings.
   - Evaluates authority tiers (`HIGH_AUTHORITY`, `MEDIUM_AUTHORITY`, `LOW_AUTHORITY`), categories (`academic`, `government`, `standards`, `university`, `preprint`, `official_doc`, `industry`, `news`, `general_web`), and DOI/arXiv indicators.
   - Distinguishes preprints and publisher news from verified peer-reviewed articles.
4. **Verification & Quality Gate (`researchVerifier.ts`)**:
   - Checks directional polarity inversions, numeric/unit/date/scope discrepancies, and keyword-only overlap without factual entailment.
   - Rejects fabricated or missing evidence IDs rather than attaching arbitrary records.
   - Executes **`runResearchQualityGate` (8 checks)**:
     1. Query Interpretation & Ambiguity Resolution
     2. Claim-to-Evidence Traceability
     3. Clean Citation Normalization
     4. Numerical Grounding (No Fabricated Statistics)
     5. Source Quality & Publisher Metadata
     6. Source Conflict Audit
     7. Benchmark Comparability Qualification
     8. Epistemic Language Calibration

---

## Model Fallback & Quota Resilience

Implemented in `src/services/geminiClient.ts`:
- **Fallback chain**: `gemini-3.8-flash` → `gemini-helium` → `gemini-3.5-flash-lite`.
- **Per-model timeout**: `12_000 ms` fail-fast via `withAttemptTimeout` (prevents hanging under high demand while catching post-timeout rejections cleanly).
- **Cooldown tracking**: Exhausted/overloaded/hanging models enter a **5-minute cooldown** for the server key so subsequent pipeline steps skip straight to the responsive model.
- **Grounding cooldown**: If Google Search grounding returns `429 RESOURCE_EXHAUSTED`, grounding enters a 5-minute cooldown immediately and `searchWeb` switches cleanly to knowledge-only synthesis with `sources: []` and explicit no-fabrication instructions (zero invented URLs or citations).
- **BYOK isolation**: Cooldown maps are completely bypassed for visitor-supplied BYOK requests so owner quota exhaustion never affects a visitor's own Gemini API key.
- **Recruiter quota fairness**: If a fatal quota error interrupts `/api/research/stream`, `/api/summarize`, or `/api/plagiarism` on the server key, the recruiter session's `runsUsed` count is refunded.

---

## BYOK Request Isolation (`AsyncLocalStorage`)

When a visitor supplies a Gemini API key via the `X-Gemini-API-Key` header:
1. The key is held in React component memory only (never stored in `localStorage` or `sessionStorage`).
2. `createScopedAiClient(apiKey)` instantiates an isolated `GoogleGenAI` client for that request only.
3. `runWithAiClient()` binds the client inside Node.js `AsyncLocalStorage`, preventing cross-request key leakage under concurrent traffic.
4. `scrubAndSanitizeError()` strips the BYOK key string from any error text before sending responses.

---

## Persistence & Firestore Schema

When `VITE_FIREBASE_*` variables are configured, saved reports persist to the `researches/{researchId}` collection in Cloud Firestore. `firestore.rules` enforces:
- Default deny across all unmatched paths.
- Owner-only `get`, `list`, `create`, `update`, and `delete` (`request.auth.uid == resource.data.userId`).
- Strict field allowlists, data-type checks, array/string size caps, and immutable `userId` / `createdAt` timestamps on updates.

When Firebase is unconfigured, `src/lib/firebase.ts` automatically falls back to local **Guest Scholar** mode without throwing runtime errors.
