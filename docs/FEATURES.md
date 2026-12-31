# Feature Reference

A factual overview of every implemented capability in **Lumen AI** and where it lives in the codebase.

---

## 1. Autonomous Research Agent
- **Source:** `src/services/researchAgent.ts`, `src/components/ui/AgentExecutionPanel.tsx`
- Streams real-time progress over SSE (`POST /api/research/stream`) covering intent auditing, task planning, web/academic/quantitative retrieval, evidence extraction, conflict checks, draft synthesis, citation alignment patching, and final quality gate sign-off.
- Supports request cancellation via `AbortSignal` and clean disconnect handling on premature client TCP closure.

## 2. Intent Understanding & Ambiguity Resolution
- **Source:** `src/services/researchIntent.ts`
- Detects standalone polysemous queries (e.g., `"RAM"`, `"Mercury"`, `"Rust"`, `"Jaguar"`) and returns structured `ClarificationOption[]` choices before launching research tasks.
- Distinguishes contextualized queries (e.g., `"DDR5 RAM speed and latency"`, `"Planet Mercury astronomy orbit"`) so unambiguous topics proceed directly.

## 3. Source Normalization, Authority Tiering & Evidence Extraction
- **Source:** `src/services/researchTools.ts`
- Normalizes redirect URLs from Google Search grounding when destination targets are valid and flags unresolved opaque redirects.
- Classifies sources into `HIGH_AUTHORITY`, `MEDIUM_AUTHORITY`, or `LOW_AUTHORITY` across 9 categories (`academic`, `government`, `standards`, `university`, `preprint`, `official_doc`, `industry`, `news`, `general_web`).
- Extracts structured `ResearchEvidence` items including optional numerical metrics, units, year/date, geography, sample size, and benchmark qualifiers.

## 4. Claim Verification & 8-Check Quality Gate
- **Source:** `src/services/researchVerifier.ts`
- Verifies claims against cited evidence records for:
  - Directional polarity inversions (contradictions)
  - Numeric and unit mismatches
  - Temporal year discrepancies
  - Geographical scope mismatches
  - Keyword-only overlap without factual entailment
- Runs `runResearchQualityGate` with 8 checks producing a `0–100` audit score and pass/fail details:
  1. Query Interpretation & Ambiguity Resolution
  2. Claim-to-Evidence Traceability
  3. Clean Citation Normalization
  4. Numerical Grounding (No Fabricated Statistics)
  5. Source Quality & Publisher Metadata
  6. Source Conflict Audit
  7. Benchmark Comparability Qualification
  8. Epistemic Language Calibration

## 5. Portfolio Demo Mode & Live Query Access Gate
- **Source:** `src/data/mockData.ts`, `src/components/ui/UnlockLiveResearchModal.tsx`, `src/components/ui/HowItWorksModal.tsx`, `src/serverApp.ts`
- **3 pre-cached sample reports** (zero API calls):
  1. *Analyze Q4 D2C e-commerce return rate drivers and margin impact*
  2. *Compare BigQuery vs. Snowflake pricing and performance for mid-size analytics teams*
  3. *Evaluate top open-source AI agent frameworks for automated web research*
- Replays the step-by-step progress timeline before displaying cached reports tagged as cached demo outputs.
- Intercepts custom queries via a two-tab modal:
  - **Recruiter Passcode:** Server-validated (timing-safe), HMAC session token, capped at 3 live runs per session with live remaining counter and automatic refund on server-key quota failure.
  - **Bring Your Own Key (BYOK):** Memory-only Gemini API key scoped per request via `AsyncLocalStorage`.

## 6. Plagiarism & AI-Writing Detection
- **Source:** `POST /api/plagiarism` (`src/serverApp.ts`), `src/components/ui/HighlightedPlagiarismText.tsx`
- Evaluates submitted text for AI-writing probability (`aiGenerated`, `aiProbability`) and web-grounded similarity matches (`source`, `url`, `similarity`, `explanation`, `matchedText`, `severity`).
- Renders inline color-coded highlights for `low`, `medium`, and `high` severity matches.
- Gracefully degrades to AI-writing-pattern analysis (`matches: []`) when live search grounding quota is unavailable.

## 7. URL & Multimedia Summarization
- **Source:** `POST /api/summarize` (`src/serverApp.ts`)
- Strictly validates URL protocols and hosts (blocking unsafe schemes like `javascript:` or malformed URLs) before generating grounded summaries server-side.

## 8. Analytical Visualizations, Citation Network & 3D Concept Models
- **Charts:** Built with `recharts` supporting `bar`, `line`, `pie`, `area`, `radar`, and `scatter` chart types.
- **Citation Network (`src/components/ui/CitationWeb.tsx`):** SVG-based semantic node graph color-coded by source category (`primary`, `government`, `academic`, `official_doc`, `industry`, `news`, `foundational`, `draft`).
- **3D Concept Viewer (`src/components/ui/ConceptModelViewer.tsx`):** Interactive orbitable Three.js / React Three Fiber / Drei viewer featuring **8 procedural models**: `atom`, `molecule`, `network`, `chip`, `quantum`, `galaxy`, `brain`, and `dna`.

## 9. Multi-Format Document Exports
- **Source:** `src/lib/export.ts`
- **PDF** (`exportToPDF` via `jspdf`)
- **DOCX** (`exportToDOCX` via `docx`)
- **LaTeX** (`exportToLaTeX`, generating clean `.tex` source)

## 10. Configurable Research Settings
- **Source:** `src/components/ui/AgentSettingsModal.tsx`
- `depth`: `quick` | `standard` | `deep`
- `maxIterations`: `1`–`10` (validated server-side)
- `sourcePreference`: `general` | `academic` | `authoritative` | `industry`
- `recentSourcesOnly`: boolean
- `requireQuantitativeData`: boolean

## 11. Firebase Authentication & Guest Scholar Fallback
- **Source:** `src/lib/firebase.ts`, `firestore.rules`
- Optional Google Sign-In and Firestore cloud persistence for saved research reports.
- Automatic local **Guest Scholar** mode when Firebase client variables are omitted, with zero console errors or startup crashes.
