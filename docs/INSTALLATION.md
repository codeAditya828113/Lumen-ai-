# Installation & Local Setup Guide

Follow this guide to run **Lumen AI** locally, verify tests, and optionally enable live Gemini API research and Firebase cloud sync.

---

## Prerequisites

- **Node.js** `>= 20` (Node 22 recommended for native `node server.ts` bootstrapping)
- **npm** (included with Node.js)
- **Git**

Check your installed versions:
```bash
node -v
npm -v
```

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/codeAditya828113/Lumen-A.I.git
cd Lumen-A.I
```

---

## Step 2: Install Dependencies

```bash
npm install
```

*(For clean CI-equivalent installs using `package-lock.json` if present, use `npm ci`.)*

---

## Step 3: Create Your `.env` File

```bash
cp .env.example .env
```

### Minimal Setup (Portfolio Demo Mode — Zero API Calls)
You can start the app immediately without any API keys or Firebase credentials. The 3 pre-cached sample research reports, architecture modal, and UI exploration all work offline from the Gemini API.

### Enabling Live Gemini Research
1. Obtain a key from [Google AI Studio](https://aistudio.google.com/).
2. Set it in `.env`:
   ```env
   GEMINI_API_KEY="your-actual-gemini-api-key"
   RECRUITER_PASSCODE="choose-a-strong-passcode"
   SESSION_SECRET="optional-random-hex-secret"
   ```
   - Never prefix `GEMINI_API_KEY` with `VITE_`—it must remain strictly server-side.
   - When `RECRUITER_PASSCODE` is unset locally, the server falls back to `LUMEN-DEMO-2026` for convenience. Always override this in public deployments.

### Enabling Firebase Auth & Cloud History (Optional)
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Google** (and optionally Anonymous).
3. Create a **Cloud Firestore** database and deploy `firestore.rules`:
   ```bash
   firebase deploy --only firestore:rules
   ```
4. Add your web app's config values to `.env`:
   ```env
   VITE_FIREBASE_API_KEY="your-firebase-web-api-key"
   VITE_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="your-project-id"
   VITE_FIREBASE_APP_ID="your-firebase-app-id"
   VITE_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
   ```
5. Optionally set `RATE_LIMIT_STORE="firestore"` in production deployments for persistent sliding-window rate limits.

If these variables are left blank, Lumen AI automatically runs in **Guest Scholar** mode with zero errors.

---

## Step 4: Start the Development Server

```bash
npm run dev
```

This runs `tsx server.ts`, starting the unified Express API + Vite frontend server on **`http://localhost:3000`**.

Verify the backend health endpoint:
```bash
curl http://localhost:3000/api/health
```

---

## Step 5: Lint, Test & Build

```bash
# Type-check with TypeScript (tsc --noEmit)
npm run lint

# Run all 83 automated unit & integration tests (mocked Gemini provider, no quota used)
npm test

# Build production frontend bundle into dist/
npm run build

# Start production server (serves dist/ + API endpoints)
npm start
```

---

## Troubleshooting

| Issue | Likely Cause | Fix |
| :--- | :--- | :--- |
| Live query opens **Unlock Live Research** modal | Portfolio Demo Mode is locked by default | Click a cached sample card, enter your `RECRUITER_PASSCODE`, or use your own Gemini key in the BYOK tab |
| `429 RESOURCE_EXHAUSTED` / search quota message | Server API key hit Google Search grounding quota | Wait for quota reset, switch to BYOK with a billed key, or use the automatic `gemini-3.5-flash-lite` knowledge fallback (no fabricated citations) |
| Google Sign-In disabled / unavailable | `VITE_FIREBASE_*` keys are unset | Configure Firebase variables in `.env` or continue in Guest Scholar mode |
| Port `3000` already in use | Another process occupies port 3000 | Set `PORT="3001"` in `.env` or stop the conflicting process |
| HMR WebSocket message in hosted previews | `DISABLE_HMR=true` disables Vite HMR | Safe to ignore in hosted preview environments |
