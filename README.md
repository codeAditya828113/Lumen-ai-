<div align="center">

<img src="docs/assets/lumen-banner.jpg" alt="Lumen AI Banner — Deep navy glassmorphism prism and citation constellation" width="100%" />

<br />

<img src="docs/assets/lumen-logo.svg" alt="Lumen AI Logo" width="72" height="72" />

# Lumen AI

### Autonomous Research & Evidence-Verified Academic Intelligence Platform

*Turn complex research questions into structured, source-attributed, export-ready documents—powered by an autonomous multi-stage Gemini research agent, strict claim verification, and interactive 3D visualization.*

<br />

<!-- Dynamic Repository Badges (automatically reflect live status on GitHub) -->
[![Live Demo](https://img.shields.io/badge/Live_Demo-lumen--ai--1dbk.onrender.com-93c5fd?style=flat-square&labelColor=0a0a0c)](https://lumen-ai-1dbk.onrender.com/)
[![GitHub stars](https://img.shields.io/github/stars/codeAditya828113/Lumen-A.I?style=flat-square&color=22d3ee&labelColor=0a1628)](https://github.com/codeAditya828113/Lumen-A.I/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/codeAditya828113/Lumen-A.I?style=flat-square&color=3b82f6&labelColor=0a1628)](https://github.com/codeAditya828113/Lumen-A.I/network/members)
[![GitHub issues](https://img.shields.io/github/issues/codeAditya828113/Lumen-A.I?style=flat-square&color=38bdf8&labelColor=0a1628)](https://github.com/codeAditya828113/Lumen-A.I/issues)
[![CI Status](https://img.shields.io/github/actions/workflow/status/codeAditya828113/Lumen-A.I/ci.yml?style=flat-square&label=CI&labelColor=0a1628)](https://github.com/codeAditya828113/Lumen-A.I/actions/workflows/ci.yml)
[![License Status](https://img.shields.io/badge/license-not%20yet%20specified-64748b?style=flat-square&labelColor=0a1628)](#license--acknowledgements)

<!-- Core Technology Badges -->
![React 19](https://img.shields.io/badge/React-19-0a1628?style=flat-square&logo=react&logoColor=22d3ee)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-0a1628?style=flat-square&logo=typescript&logoColor=3b82f6)
![Vite](https://img.shields.io/badge/Vite-8.3-0a1628?style=flat-square&logo=vite&logoColor=38bdf8)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-0a1628?style=flat-square&logo=tailwindcss&logoColor=22d3ee)
![Gemini API](https://img.shields.io/badge/Google_Gemini-@google/genai-0a1628?style=flat-square&logo=google&logoColor=60a5fa)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-0a1628?style=flat-square&logo=firebase&logoColor=f59e0b)
![Three.js](https://img.shields.io/badge/Three.js-R3F_3D-0a1628?style=flat-square&logo=threedotjs&logoColor=e2e8f0)

<br />

**[Live Demo](https://lumen-ai-1dbk.onrender.com/)** · **[About](#-about-lumen-ai)** · **[Features](#-key-features)** · **[Architecture](#-system-architecture)** · **[Setup](#-installation--setup)** · **[Usage](#-usage-guide)** · **[Roadmap](#-roadmap)** · **[Contributing](#-contributing)**

</div>

---

## About Lumen AI

**Lumen AI** is a full-stack AI research and academic intelligence platform built to move beyond single-shot LLM text generation. Instead of returning opaque answers with unverified links, Lumen AI runs a **structured, multi-stage autonomous research agent** that interprets query intent, plans targeted research tasks, retrieves and normalizes sources via Google Search grounding, checks factual consistency across evidence records, flags source conflicts, and compiles publication-ready reports.

### The Problem It Solves
Standard AI chat interfaces frequently blend facts with speculation, cite broken or unnormalized redirect URLs, overlook contradictions between sources, and lack document export or reproducibility controls. Lumen AI addresses these gaps by:

- **Enforcing Intent & Disambiguation** before researching polysemous queries (e.g., standalone `"RAM"`, `"Mercury"`, `"Rust"`, or `"Jaguar"`).
- **Normalizing & Tiering Sources** (`HIGH_AUTHORITY`, `MEDIUM_AUTHORITY`, `LOW_AUTHORITY`) with explicit peer-review, preprint, government, standards, and DOI/arXiv classification.
- **Auditing Claims Against Evidence** for numeric, unit, temporal, geographical scope, and directional contradiction mismatches before sign-off.
- **Protecting Live API Quotas Safely** for public portfolio showcasing through a zero-API-call **Portfolio Demo Mode**, a server-verified **Recruiter Passcode** gate, and memory-only **Bring Your Own Key (BYOK)** support.

---

## Key Features

Every feature listed below is implemented directly in this repository. For deeper technical specifications, see [`docs/FEATURES.md`](docs/FEATURES.md).

### Autonomous Research & Verification
- **Multi-Stage Autonomous Research Agent** (`src/services/researchAgent.ts`): Executes an iterative SSE-streamed lifecycle covering intent analysis, planning, task execution, evidence extraction, conflict detection, sufficiency evaluation, targeted replanning, report synthesis, integrity review, and quality gate sign-off.
- **Intent Analysis & Disambiguation** (`src/services/researchIntent.ts`): Detects ambiguous queries, extracts constraints and temporal context, and proposes clarification options before burning search calls.
- **Dynamic Research Planner** (`src/services/researchPlanner.ts`): Decomposes validated research goals into prioritized tasks (`background`, `applications`, `risks`, `evidence`, `analysis`, `quantitative`, `methodology`) scaled to the selected research depth.
- **Evidence Gathering & Source Normalization** (`src/services/researchTools.ts`): Uses Gemini with Google Search grounding, strips Google/Vertex redirect wrappers when resolvable, flags unresolved redirects, detects authority tiers, and preserves zero-fabrication integrity when search quota is unavailable.
- **Claim Verification & Conflict Detection** (`src/services/researchVerifier.ts`): Checks claims for directional polarity inversions, numeric/unit/date/scope discrepancies, and keyword-only overlap without factual entailment. Rejects unsupported or fabricated evidence IDs.
- **8-Check Research Quality Gate** (`runResearchQualityGate`): Audits every drafted report across *Query Interpretation*, *Claim-to-Evidence Traceability*, *Clean Citation Normalization*, *Numerical Grounding*, *Source Quality & Publisher Metadata*, *Source Conflict Audit*, *Benchmark Comparability Qualification*, and *Epistemic Language Calibration*.
- **Model Fallback & Resilience** (`src/services/geminiClient.ts`): Fails over across `gemini-3.8-flash` → `gemini-helium` → `gemini-3.5-flash-lite` with per-model timeouts (12 s), 5-minute cooldown tracking (isolated from BYOK visitor keys), and clean knowledge-only synthesis when search grounding quota returns `429`.

### Analysis, Visualization & Exports
- **Plagiarism & AI-Writing Detection** (`POST /api/plagiarism` + `HighlightedPlagiarismText.tsx`): Evaluates submitted text for AI-generation probability and web-grounded similarity matches, rendering inline color-coded highlights by severity (`low`, `medium`, `high`).
- **URL / Multimedia Summarization** (`POST /api/summarize`): Summarizes web content and media links via server-side Gemini calls with strict URL validation.
- **Analytical Charts** (`Recharts`): Renders bar, line, pie, area, radar, and scatter visualizations tied to structured report data and source attribution.
- **Interactive Citation Network** (`CitationWeb.tsx`): Maps semantic relationships between the primary research document and cited academic, government, official documentation, industry, and news nodes.
- **Interactive 3D Concept Models** (`ConceptModelViewer.tsx`): Powered by Three.js, React Three Fiber, and Drei with 8 orbitable procedural models (`atom`, `molecule`, `network`, `chip`, `quantum`, `galaxy`, `brain`, `dna`).
- **Document Exports** (`src/lib/export.ts`): Generates downloadable **PDF** (`jspdf`), **DOCX** (`docx`), and **LaTeX** (`.tex`) research documents complete with structured sections, tables, citations, and metadata.

### Workspace, Auth & Portfolio Safety
- **Portfolio Demo Mode (Default, Zero API Calls)**: Includes 3 pre-cached, realistic sample research reports (`src/data/mockData.ts`) with replayed step-by-step progress animations so visitors can explore the full experience immediately without consuming Gemini API quota.
- **Live Query Access Gate** (`UnlockLiveResearchModal.tsx`): Protects live server-side endpoints behind either a server-verified **Recruiter Passcode** (timing-safe SHA-256 comparison, HMAC session token, capped at 3 live runs per session) or a **memory-only BYOK Gemini API key** scoped per request with Node `AsyncLocalStorage`.
- **Configurable Agent Settings** (`AgentSettingsModal.tsx`): Controls research depth (`quick` / `standard` / `deep`), `maxIterations` (1–10), `sourcePreference` (`general` / `academic` / `authoritative` / `industry`), `recentSourcesOnly`, and `requireQuantitativeData`.
- **Firebase Authentication & Research History** (`src/lib/firebase.ts`, `firestore.rules`): Optional Google Sign-In and Firestore-backed saved research library with owner-only security rules—seamlessly falling back to zero-error local **Guest Scholar** mode when Firebase credentials are not configured.
- **Portfolio Header & Architecture Modal** (`HowItWorksModal.tsx`): Explains the end-to-end pipeline, stack, and production cost-control design directly inside the app.

---

## Screenshots & Demo

> **Live Demo:** **[https://lumen-ai-1dbk.onrender.com/](https://lumen-ai-1dbk.onrender.com/)** *(hosted on Render free tier—first visit after inactivity may take ~30–50 seconds to wake up).*
>
> Verified screenshots are awaiting upload to avoid displaying fabricated or mismatched imagery. You can also explore the full **Portfolio Demo Mode** locally in under 2 minutes with zero API calls—see [Installation & Setup](#-installation--setup).

| View | Preview Slot | Description |
| :--- | :---: | :--- |
| **Landing & Sample Cards** | `docs/screenshots/01-landing-demo-mode.png` | Portfolio Demo Mode header pill, search input, and 3 pre-cached sample research cards |
| **Agent Execution Panel** | `docs/screenshots/02-agent-execution.png` | Real-time SSE progress stages, task queue, and agent reasoning log |
| **Structured Report & Charts** | `docs/screenshots/03-research-report.png` | Executive summary, verified findings, quality gate score, and Recharts analytics |
| **Citation Web & 3D Models** | `docs/screenshots/04-citation-network-3d.png` | Interactive `CitationWeb` node graph and Three.js `ConceptModelViewer` |
| **Plagiarism Detection** | `docs/screenshots/05-plagiarism-check.png` | Highlighted text matches and AI-probability evaluation |
| **Live Access Gate Modal** | `docs/screenshots/06-access-gate-modal.png` | Recruiter Passcode and memory-only BYOK Gemini API key tabs |

To add screenshots, save PNG captures using the filenames above—see [`docs/screenshots/README.md`](docs/screenshots/README.md).

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 7.0, Vite 8.3, Tailwind CSS 4.3, Motion (`motion/react`), GSAP, Lenis, Lucide React |
| **Visualization & 3D** | Recharts 3.10, Three.js 0.187, React Three Fiber 9.8, Drei 10.7, `html-to-image`, `react-markdown`, QR Code (`qrcode`, `qrcode.react`, `react-qr-code`) |
| **Backend & Security** | Node.js (ESM), Express 4.21, `tsx`, `dotenv`, `AsyncLocalStorage` (BYOK request isolation), HMAC-SHA256 session tokens, Sliding-window rate limiters (Memory / Firestore) |
| **AI & Grounding** | Google Gemini API (`@google/genai` 2.4), Google Search grounding, `jsonrepair` structured-output recovery |
| **Auth & Persistence** | Firebase 13.2 (Client Auth & Firestore), Firebase Admin 14.5 (Server ID token verification), strict `firestore.rules` |
| **Document Export** | `jspdf` 4.2 (PDF), `docx` 9.15 (DOCX), built-in LaTeX (`.tex`) compiler |
| **Testing & Tooling** | Custom integration & unit test suite via `tsx` (83 tests), TypeScript compiler (`tsc --noEmit`), Vite production build |

---

## System Architecture

Lumen AI runs as a unified full-stack TypeScript application. In development and production, `server.ts` bootstraps Express (`src/serverApp.ts`), which exposes secured API endpoints and serves either Vite middleware (dev) or the built SPA bundle from `dist/` (production). All Gemini API keys remain strictly server-side.

```mermaid
flowchart TB
    subgraph Client["React 19 + Vite Frontend (Browser)"]
        UI["Workspace UI & Sample Demo Cards\n(src/App.tsx, src/data/mockData.ts)"]
        Gate["Live Access Gate\n(Passcode Token / Memory-Only BYOK)"]
        Viz["Recharts, CitationWeb & 3D Viewer\n(Three.js / R3F)"]
        Export["Document Exporter\n(PDF · DOCX · LaTeX)"]
        FBClient["Firebase Client SDK\n(Optional Auth & History / Guest Mode)"]
    end

    subgraph Server["Express Backend (server.ts → src/serverApp.ts)"]
        Sec["Security Middleware\n(Firebase ID Token Check · Access Gate · Rate Limiters)"]
        Routes["API Routes\n(/api/research/stream · /api/summarize · /api/plagiarism · /api/portfolio/verify-passcode)"]
        Scope["BYOK Request Isolation\n(AsyncLocalStorage)"]
    end

    subgraph Agent["Autonomous Research Pipeline (src/services/)"]
        Intent["1. Intent & Ambiguity Analyzer\n(researchIntent.ts)"]
        Planner["2. Dynamic Task Planner\n(researchPlanner.ts)"]
        Tools["3. Search & Evidence Extraction\n(researchTools.ts)"]
        Verifier["4. Conflict, Claim & 8-Check Quality Gate\n(researchVerifier.ts)"]
        Synth["5. Grounded Synthesis & Audit\n(researchAgent.ts)"]
        Gemini["Gemini Client & Model Fallback\n(geminiClient.ts)"]
    end

    subgraph External["External Services"]
        GeminiAPI["Google Gemini API\n(+ Google Search Grounding)"]
        Firestore["Cloud Firestore & Firebase Auth"]
    end

    UI --> Gate
    Gate --> Routes
    UI --> FBClient
    FBClient -.optional sync.-> Firestore

    Routes --> Sec --> Scope --> Synth
    Routes --> Scope
    Scope --> Gemini

    Synth --> Intent --> Planner --> Tools --> Verifier --> Synth
    Intent --> Gemini
    Planner --> Gemini
    Tools --> Gemini
    Verifier --> Gemini
    Gemini --> GeminiAPI

    Sec -.rate limits / token verification.-> Firestore
    Routes -- "SSE Stream (progress, audit, paper)" --> UI
    UI --> Viz
    UI --> Export
```

For full details on SSE events, rate limits, fallback cooldowns, and Firestore rules, read [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Installation & Setup

For a complete step-by-step guide including troubleshooting, see [`docs/INSTALLATION.md`](docs/INSTALLATION.md).

### 1. Prerequisites
- **Node.js** `>= 20` (Node 22 recommended for native `node server.ts` bootstrapping)
- **npm** (bundled with Node.js)
- **Google Gemini API Key** *(only needed for live AI queries; Portfolio Demo Mode works without a key)*
- **Firebase Project** *(optional; enables Google Sign-In and cloud research history)*

### 2. Clone & Install Dependencies
```bash
git clone https://github.com/codeAditya828113/Lumen-A.I.git
cd Lumen-A.I
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.example .env
```
Open `.env` and set your own `GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/)) and optionally customize `RECRUITER_PASSCODE` and `VITE_FIREBASE_*` values. Leave Firebase variables blank to run in **Guest Scholar** mode.

### 4. Start Development Server
```bash
npm run dev
```
The unified Express + Vite server starts on **`http://localhost:3000`**.

### 5. Build, Lint & Run Tests
```bash
# Type-check TypeScript (no emit)
npm run lint

# Run automated unit & integration test suite (83 tests, mocked Gemini provider)
npm test

# Build production frontend bundle into dist/
npm run build

# Run production server (serves dist/ + API routes)
npm start
```

---

## Environment Variables

All environment variables are documented in [`.env.example`](.env.example). **Never commit real keys, tokens, or service-account files.**

| Variable | Scope | Required | Default | Purpose |
| :--- | :--- | :---: | :--- | :--- |
| `GEMINI_API_KEY` | Server | For live AI | — | Authenticates server-side calls to the Google Gemini API. Never sent to the browser. |
| `RECRUITER_PASSCODE` | Server | Optional | `LUMEN-DEMO-2026` | Passcode unlocking 3 live Gemini queries per recruiter session via timing-safe verification. |
| `SESSION_SECRET` | Server | Optional | Random per boot | Secret used to HMAC-sign short-lived recruiter session tokens. |
| `PORT` | Server | Optional | `3000` | HTTP port for the Express server. |
| `APP_URL` | Server | Optional | `http://localhost:3000` | Base hosted URL for self-referential references. |
| `RATE_LIMIT_STORE` | Server | Optional | `memory` (dev/test) | Sliding-window rate-limit store backend (`memory` or `firestore`). |
| `FIREBASE_PROJECT_ID` | Server | Optional | Falls back to `VITE_FIREBASE_PROJECT_ID` | Firebase project ID for server-side Admin token verification. |
| `FIREBASE_DATABASE_ID` | Server | Optional | Falls back to `VITE_FIREBASE_DATABASE_ID` | Custom Firestore database ID (if not `(default)`). |
| `VITE_FIREBASE_API_KEY` | Client | Optional | — | Firebase web app API key (enables Google Sign-In & sync). |
| `VITE_FIREBASE_AUTH_DOMAIN` | Client | Optional | — | Firebase Auth domain. |
| `VITE_FIREBASE_PROJECT_ID` | Client | Optional | — | Firebase project ID for client SDK. |
| `VITE_FIREBASE_APP_ID` | Client | Optional | — | Firebase web app ID. |
| `VITE_FIREBASE_STORAGE_BUCKET` | Client | Optional | — | Optional Firebase Storage bucket. |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Client | Optional | — | Optional Firebase messaging sender ID. |
| `VITE_FIREBASE_MEASUREMENT_ID` | Client | Optional | — | Optional Firebase Analytics measurement ID. |
| `VITE_FIREBASE_DATABASE_ID` | Client | Optional | `(default)` | Optional named Firestore database ID. |

---

## Project Structure

```text
Lumen-A.I/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml            # Structured bug report form
│   │   ├── feature_request.yml       # Structured feature request form
│   │   └── config.yml                # Issue chooser configuration
│   ├── workflows/
│   │   └── ci.yml                    # Automated lint, test & build workflow
│   ├── PULL_REQUEST_TEMPLATE.md      # Pull request checklist
│   └── dependabot.yml                # Weekly dependency update checks
├── docs/
│   ├── assets/
│   │   ├── lumen-banner.jpg          # Custom hero & GitHub social preview banner
│   │   └── lumen-logo.svg            # Vector prism brand emblem
│   ├── screenshots/
│   │   └── README.md                 # Screenshot gallery capture guide
│   ├── ARCHITECTURE.md               # System design, SSE protocol & agent pipeline
│   ├── FEATURES.md                   # Complete implemented feature breakdown
│   ├── INSTALLATION.md               # Detailed setup & troubleshooting guide
│   └── SECURITY.md                   # Threat model & security architecture controls
├── src/
│   ├── components/ui/
│   │   ├── AgentExecutionPanel.tsx   # Live/demo agent step timeline & logs
│   │   ├── AgentSettingsModal.tsx    # Research depth, iterations & source prefs
│   │   ├── CitationWeb.tsx           # Interactive semantic citation network graph
│   │   ├── ConceptModelViewer.tsx    # Three.js / R3F 3D concept visualizations (8 models)
│   │   ├── GlassCard.tsx             # Reusable glassmorphism card primitive
│   │   ├── HighlightedPlagiarismText.tsx # Inline severity-coded match highlighter
│   │   ├── HowItWorksModal.tsx       # Architecture & cost-control overview modal
│   │   ├── InteractiveBackground.tsx # Ambient interactive background layer
│   │   ├── IntroScreen.tsx           # Initial landing intro experience
│   │   ├── Scroll3DButton.tsx        # Scroll-aware 3D interactive button
│   │   ├── Scroll3DSection.tsx       # Scroll-aware 3D section wrapper
│   │   └── UnlockLiveResearchModal.tsx # Recruiter Passcode & memory-only BYOK modal
│   ├── data/
│   │   └── mockData.ts               # 3 pre-cached Portfolio Demo Mode reports
│   ├── lib/
│   │   ├── export.ts                 # PDF, DOCX & LaTeX document generators
│   │   ├── firebase.ts               # Firebase init, Guest Scholar fallback & sanitizer
│   │   └── utils.ts                  # Shared styling/utility helpers
│   ├── services/
│   │   ├── apiSecurity.ts            # Token verification, validators & rate limiters
│   │   ├── gemini.ts                 # Frontend API & SSE client wrapper
│   │   ├── geminiClient.ts           # Server Gemini singleton, BYOK scope & fallback
│   │   ├── researchAgent.ts          # Main autonomous research orchestrator
│   │   ├── researchIntent.ts         # Query intent & polysemy disambiguation
│   │   ├── researchPlanner.ts        # Dynamic research task planner
│   │   ├── researchTools.ts          # Search grounding, URL normalization & extraction
│   │   └── researchVerifier.ts       # Claim verification, conflicts & 8-check gate
│   ├── tests/
│   │   └── researchAgent.test.ts     # 83 automated unit & integration tests
│   ├── App.tsx                       # Primary application shell & research workspace
│   ├── index.css                     # Tailwind CSS v4 entry & theme styles
│   ├── main.tsx                      # React root entry point
│   ├── serverApp.ts                  # Express routes, SSE handler & access gate
│   └── types.ts                      # Shared TypeScript interfaces & enums
├── .env.example                      # Safe environment variable template
├── .gitignore                        # Hardened ignore rules for secrets & artifacts
├── CHANGELOG.md                      # Structured release & project history
├── CODE_OF_CONDUCT.md                # Contributor Covenant v2.1
├── CONTRIBUTING.md                   # Contribution workflow & standards
├── SECURITY.md                       # Vulnerability reporting policy
├── firestore.rules                   # Strict owner-only Firestore security rules
├── index.html                        # HTML entry point & OpenGraph meta tags
├── metadata.json                     # App metadata & capabilities
├── package.json                      # Scripts & dependency manifest
├── server.ts                         # Universal Node/tsx server bootstrapper
├── tsconfig.json                     # TypeScript compiler configuration
└── vite.config.ts                    # Vite & Tailwind CSS plugin configuration
```

---

## Usage Guide

1. **Try Portfolio Demo Mode Instantly**: Click any of the 3 sample research cards directly below the search bar to watch the step-by-step execution replay and explore a full cached report—zero API calls required.
2. **Unlock Live Queries** *(for custom topics)*: Submit any custom query to open the **Unlock Live Research** modal, then either:
   - Enter a **Recruiter Passcode** (up to 3 live queries per session, tracked with a live remaining-runs counter), or
   - Paste your own **Gemini API Key** (kept strictly in React memory and forwarded per request over server proxy—never persisted to `localStorage`).
3. **Configure Agent Settings**: Open the settings modal to adjust research depth (`quick`, `standard`, `deep`), maximum iterations (`1–10`), source preference (`general`, `academic`, `authoritative`, `industry`), recency filter, and quantitative data requirement.
4. **Inspect Findings, Citations & Verification**: Review the executive summary, structured paper sections, verification score, **8-check Quality Gate Audit**, source authority badges, conflict notes, analytical Recharts visualizations, **CitationWeb**, and interactive **3D Concept Models**.
5. **Run Plagiarism & AI-Writing Detection**: Switch to the plagiarism tab, paste draft text, and inspect AI-generation probability alongside highlighted source matches.
6. **Summarize URLs / Media**: Use the summarize workflow to generate concise summaries of validated external links.
7. **Export Research Documents**: Use the toolbar export controls to download the current report as **PDF**, **DOCX**, or **LaTeX (`.tex`)**.

---

## Roadmap

### Completed
- [x] Multi-stage autonomous research agent with SSE progress streaming
- [x] Intent analysis and polysemy disambiguation
- [x] Source URL normalization, authority tiering, and conflict detection
- [x] Claim-to-evidence verification and 8-check Research Quality Gate
- [x] Model fallback chain (`gemini-3.8-flash` → `gemini-helium` → `gemini-3.5-flash-lite`) with timeout & grounding-quota cooldown isolation
- [x] Plagiarism & AI-writing detection with inline highlighted matches
- [x] Recharts visualizations, interactive `CitationWeb`, and 8 Three.js 3D concept models
- [x] PDF, DOCX, and LaTeX document exports
- [x] Portfolio Demo Mode (3 cached reports), Recruiter Passcode gate (3 runs/session), and memory-only BYOK support
- [x] Optional Firebase Auth & Firestore history with owner-only rules and Guest Scholar fallback
- [x] 83 automated unit & integration tests (all mocked at the Gemini boundary)

### Planned & Potential Enhancements
- [ ] Upload verified 1440×900 application screenshots to `docs/screenshots/`
- [ ] Deploy a dedicated public live demo URL and link it in this README
- [ ] Add an explicit open-source `LICENSE` file (recommended: MIT)
- [ ] Expand automated end-to-end browser tests (e.g., Playwright smoke tests covering Demo Mode and exports)
- [ ] Support BibTeX/RIS standalone bibliography export alongside LaTeX
- [ ] Add persisted Redis/Upstash rate-limit adapter option for multi-instance deployments

---

## Contributing

Contributions, bug reports, and documentation improvements are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) before submitting a pull request.

Quick workflow:
1. **Fork** the repository on GitHub.
2. **Create a feature branch**: `git checkout -b feat/your-improvement`
3. **Make focused changes** and verify no secrets or `.env` files are staged.
4. **Run verification checks**:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
5. **Open a Pull Request** using the provided PR template.

---

## License & Acknowledgements

### License Status
This repository does **not currently contain a `LICENSE` file**. Until a license file is explicitly added and confirmed by the repository owner, all rights remain reserved and redistribution permissions are not formally granted.

- **Recommended License:** If you intend to release Lumen AI as open source for developers and recruiters to explore and contribute to, the **MIT License** is recommended for its simplicity and broad compatibility.

### Acknowledgements
- Built with [Google Gemini API (`@google/genai`)](https://ai.google.dev/), [React](https://react.dev/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/), [Firebase](https://firebase.google.com/), [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Recharts](https://recharts.org/), [Motion](https://motion.dev/), [`jspdf`](https://github.com/parallax/jsPDF), and [`docx`](https://docx.js.org/).
- Maintained by **Aditya Kumar** — [GitHub](https://github.com/codeAditya828113) · [LinkedIn](https://www.linkedin.com/in/onlyadityakumar) · [Email](mailto:Adityachoudhary828113@gmail.com)

---

<div align="center">
  <sub>Built with precision for transparent, evidence-grounded AI research.</sub>
</div>
