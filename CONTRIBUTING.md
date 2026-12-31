# Contributing to Lumen AI

Thank you for your interest in contributing to **Lumen AI**. Whether you are fixing a bug, sharpening verification heuristics, expanding documentation, or improving accessibility, your help is appreciated.

Please take a moment to review our [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

---

## Development Workflow

1. **Fork the repository** on GitHub and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Lumen-A.I.git
   cd Lumen-A.I
   ```
2. **Add the upstream remote** (optional, helpful for syncing):
   ```bash
   git remote add upstream https://github.com/codeAditya828113/Lumen-A.I.git
   ```
3. **Install dependencies and configure `.env`**:
   ```bash
   npm install
   cp .env.example .env
   ```
   See [`docs/INSTALLATION.md`](docs/INSTALLATION.md) for full setup details. Note that running the test suite does **not** require a live Gemini API key or Firebase credentials.
4. **Create a focused branch** from `main`:
   ```bash
   git checkout -b feat/short-description
   # or: fix/short-description, docs/short-description
   ```
5. **Make your changes**:
   - Follow existing TypeScript, React functional component, and Tailwind CSS v4 conventions.
   - Keep Gemini API calls strictly server-side (`src/serverApp.ts` and `src/services/`).
   - Never fabricate citations, metrics, screenshots, or unverified test results.
   - Update relevant documentation under `docs/` or `README.md` when behavior changes.
6. **Verify locally** before committing:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
7. **Commit with clear, concise messages** (Conventional Commits style is encouraged, e.g., `feat:`, `fix:`, `docs:`, `test:`, `chore:`):
   ```bash
   git add -A
   git commit -m "fix: handle empty source list in quality gate"
   ```
8. **Push and open a Pull Request** against `main`, filling out the pull request template checklist.

---

## Testing Expectations

- Add or update automated tests in `src/tests/researchAgent.test.ts` when changing:
  - Intent disambiguation or research planning logic
  - URL normalization or source authority classification
  - Claim verification, conflict detection, or quality gate checks
  - Express API validation, authentication, rate limiting, or SSE streaming
- All automated tests use mocked Gemini providers and in-memory rate-limit stores (`INSIGHTSTREAM_TEST_MODE=1`, `RATE_LIMIT_STORE=memory`) so CI never consumes paid API quota.

---

## Security & Secret Handling

- **Never commit** `.env`, `.env.local`, API keys, recruiter passcodes, or Firebase service-account JSON files.
- Report suspected security vulnerabilities privately following [`SECURITY.md`](SECURITY.md) rather than opening a public issue.
