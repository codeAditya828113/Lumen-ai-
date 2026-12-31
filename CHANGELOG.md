# Changelog

All notable changes to **Lumen AI** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versioned Git tags have not yet been published; current repository capabilities are tracked under `[Unreleased]`.

## [Unreleased]

### Added
- **Portfolio Demo Mode:** Default zero-API-call mode with 3 pre-cached sample research reports (`src/data/mockData.ts`) and replayed progress animations.
- **Live Query Access Gate:** Modal (`UnlockLiveResearchModal.tsx`) supporting server-verified Recruiter Passcode (timing-safe comparison, HMAC session token, capped at 3 live runs per session) and memory-only BYOK Gemini API keys isolated via `AsyncLocalStorage`.
- **Portfolio Header & Architecture Modal:** Compact header controls for GitHub, LinkedIn, and `HowItWorksModal` summarizing the pipeline and cost-control design.
- **Model Fallback & Quota Resilience:** Automatic failover chain (`gemini-3.8-flash` → `gemini-helium` → `gemini-3.5-flash-lite`) with 12-second per-model timeouts, 5-minute cooldown tracking (isolated from BYOK keys), fast grounding-quota short-circuiting, and transparent knowledge-only fallback without fabricated citations.
- **Repository Documentation & GitHub Tooling:** Redesigned `README.md`, custom branding banner and vector logo in `docs/assets/`, detailed guides under `docs/` (`ARCHITECTURE.md`, `FEATURES.md`, `INSTALLATION.md`, `SECURITY.md`), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, issue/PR templates, Dependabot config, and GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- **Hardened Configuration:** Expanded `.env.example` covering all server and client variables and strengthened `.gitignore` against accidental secret or credential commits.

### Existing Core Capabilities Preserved
- Autonomous multi-stage research agent with SSE streaming (`src/services/researchAgent.ts`).
- Query intent analysis and polysemy disambiguation (`src/services/researchIntent.ts`).
- Dynamic task planning (`src/services/researchPlanner.ts`), URL normalization & source authority evaluation (`src/services/researchTools.ts`), and claim verification with an 8-check Quality Gate (`src/services/researchVerifier.ts`).
- Plagiarism & AI-writing detection with inline highlighted matches, URL/media summarization, Recharts analytics, interactive `CitationWeb`, and 8 Three.js 3D concept models.
- PDF (`jspdf`), DOCX (`docx`), and LaTeX (`.tex`) document exports.
- Optional Firebase Auth & Firestore research history with owner-only `firestore.rules` and zero-error Guest Scholar fallback.
- Automated test suite with 83 unit and integration tests (`src/tests/researchAgent.test.ts`).
