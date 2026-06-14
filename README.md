<div align="center">

# ◈ Velora

### AI-Powered Multilingual Translation Platform

*Translate. Understand. Connect.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Netlify](https://img.shields.io/badge/Netlify-Functions-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com)
[![Groq](https://img.shields.io/badge/Groq-LLM-F55036?style=for-the-badge&logo=groq&logoColor=white)](https://groq.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

---

## What is Velora?

Velora is a full-stack AI translation platform that goes beyond simple word-for-word translation. It leverages **Groq's ultra-fast LLM inference** to provide three tiers of linguistic intelligence:

1. **Translation** — Accurate translation between 42 languages powered by Llama 3.3 70B.
2. **Linguistic Explanation** — Contextual breakdown of vocabulary, grammar, and idiomatic structures.
3. **Cultural Context** — Tone, register, cultural nuances, and usage context for the translated phrase.

The result is a tool that doesn't just tell you *what* something means — it tells you *how* and *why*.

---

## Why Velora?

Most translation tools are black boxes. You paste text in, you get text out, and you have no idea *why* the translation reads the way it does, or whether it's culturally appropriate for the situation.

Velora was built to solve this:

- **Students** learning a language can understand grammar patterns, not just words.
- **Professionals** sending cross-cultural messages can verify tone and register.
- **Travellers** can grasp cultural nuance before using a phrase in context.
- **Developers** get a clean reference implementation for Groq + Netlify Functions integration.

---

## Features

| Feature | Description |
|---|---|
| 🌐 **AI Translation** | Translate between 42 languages using Llama 3.3 70B via Groq |
| ⚡ **Linguistic Explanation** | Understand vocabulary, grammar, and idiom usage behind translations |
| ◎ **Cultural Context** | Receive tone, register, and cultural nuance analysis |
| 🔍 **Auto Language Detection** | Source language auto-detected by the LLM |
| ▶ **Text-to-Speech** | Listen to translations with smart voice fallback |
| ⧉ **Copy to Clipboard** | One-click copy with keyboard shortcut (`Ctrl+Shift+C`) |
| ↔ **Language Swap** | Swap source and target languages instantly |
| ⌨ **Keyboard Shortcuts** | Press `Enter` to translate |
| 📱 **Fully Responsive** | Pixel-perfect layout from 320px to 2560px |
| ✨ **Glassmorphism UI** | Premium dark UI with animated neural background |

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | Component model, state management |
| [Vite](https://vitejs.dev) | 8 | Build tool and local development server |
| [Framer Motion](https://www.framer.com/motion) | 12 | Animations and micro-interactions |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first CSS (minimal usage) |
| Web Speech API | Browser native | Text-to-Speech output |

### Backend

| Technology | Purpose |
|---|---|
| [Netlify Functions](https://docs.netlify.com/functions/overview/) | Serverless Node.js backend — API proxy |
| [Groq API](https://console.groq.com) | Ultra-fast LLM inference for all AI features |
| `llama-3.3-70b-versatile` | Primary model for all three modes |

### Infrastructure

| Service | Purpose |
|---|---|
| [Netlify](https://netlify.com) | Static hosting + serverless functions |
| ESBuild | Netlify Functions bundler |
| GitHub | Source control |

---

## Architecture

```
┌───────────────────────────────────────────┐
│               Browser (React)             │
│                                           │
│  ┌──────────────────────────────────────┐ │
│  │           WorkspaceCard              │ │
│  │  ┌─────────────────┐  ┌───────────┐ │ │
│  │  │ TranslationPanel│  │InsightsPan│ │ │
│  │  │                 │  │el         │ │ │
│  │  │ TextInputArea   │  │ExplanCard │ │ │
│  │  │ TextOutputArea  │  │ContextCard│ │ │
│  │  │ ActionBar       │  └───────────┘ │ │
│  │  └─────────────────┘                │ │
│  └──────────────────────────────────────┘ │
│                    │                      │
│           useTranslation.js               │
│        (state management hook)            │
└────────────────────┬──────────────────────┘
                     │ fetch POST
                     ▼
┌───────────────────────────────────────────┐
│         Netlify Function: translate.js     │
│                                           │
│  1. Validate HTTP method (POST only)      │
│  2. Validate GROQ_API_KEY present         │
│  3. Parse + validate request body         │
│  4. Whitelist model check                 │
│  5. Build structured prompt by mode       │
│  6. POST to Groq API                      │
│  7. Robust JSON extraction from response  │
│  8. Return clean JSON to client           │
└────────────────────┬──────────────────────┘
                     │ HTTPS
                     ▼
┌───────────────────────────────────────────┐
│            Groq API (Cloud)               │
│     llama-3.3-70b-versatile               │
│     Inference: ~200-500ms                 │
└───────────────────────────────────────────┘
```

### Three AI Modes

All three modes share one endpoint (`/.netlify/functions/translate`) but build different structured prompts:

```
mode: "translate"   → Returns { translation, detectedLang }
mode: "explain"     → Returns { explanation }
mode: "context"     → Returns { context }
```

The LLM is instructed to respond in strict JSON only. The backend uses a three-stage extraction pipeline (direct parse → markdown strip → regex extraction) to handle edge cases in LLM output.

---

## Supported Languages

Velora supports **42 languages** including:

🇬🇧 English · 🇮🇳 Tamil · 🇮🇳 Hindi · 🇮🇳 Telugu · 🇮🇳 Kannada · 🇮🇳 Malayalam  
🇮🇳 Marathi · 🇧🇩 Bengali · 🇮🇳 Gujarati · 🇮🇳 Punjabi · 🇵🇰 Urdu  
🇨🇳 Chinese · 🇯🇵 Japanese · 🇰🇷 Korean · 🇸🇦 Arabic · 🇫🇷 French  
🇩🇪 German · 🇪🇸 Spanish · 🇮🇹 Italian · 🇵🇹 Portuguese · 🇷🇺 Russian  
🇳🇱 Dutch · 🇸🇪 Swedish · 🇳🇴 Norwegian · 🇩🇰 Danish · 🇫🇮 Finnish  
🇵🇱 Polish · 🇹🇷 Turkish · 🇻🇳 Vietnamese · 🇹🇭 Thai · 🇮🇩 Indonesian  
🇲🇾 Malay · 🇮🇷 Persian · 🇮🇱 Hebrew · 🇺🇦 Ukrainian · 🇨🇿 Czech  
🇷🇴 Romanian · 🇭🇺 Hungarian · 🇬🇷 Greek · 🇰🇪 Swahili · 🇿🇦 Afrikaans

---

## Folder Structure

```
velora/
├── netlify/
│   └── functions/
│       └── translate.js        # Serverless API — Groq proxy + validation
├── src/
│   ├── components/
│   │   ├── insights/
│   │   │   ├── InsightsPanel.jsx      # Tabbed container for Explain/Context
│   │   │   ├── ExplanationCard.jsx    # Linguistic explanation display
│   │   │   └── ContextCard.jsx        # Cultural context display
│   │   ├── layout/
│   │   │   ├── WorkspaceCard.jsx      # Unified visual container for panels
│   │   │   ├── Navbar.jsx             # Navigation bar
│   │   │   ├── Footer.jsx             # Footer
│   │   │   └── NeuralBackground.jsx   # Animated canvas background
│   │   ├── translation/
│   │   │   ├── TranslationPanel.jsx   # Language selectors + text areas
│   │   │   ├── TextInputArea.jsx      # Source text input + char counter
│   │   │   ├── TextOutputArea.jsx     # Translation output + TTS + copy
│   │   │   ├── ActionBar.jsx          # Translate / Explain / Context buttons
│   │   │   ├── LanguageSelector.jsx   # Custom dropdown (42 languages)
│   │   │   └── SwapButton.jsx         # Swap source/target languages
│   │   └── ui/
│   │       ├── Toast.jsx              # Notification toasts
│   │       ├── Badge.jsx              # Detected language badge
│   │       ├── LoadingOrb.jsx         # Animated loading indicator
│   │       └── GlassCard.jsx          # Reusable glass card container
│   ├── hooks/
│   │   ├── useTranslation.js          # Core state machine for all AI calls
│   │   ├── useSpeechOutput.js         # TTS with voice fallback logic
│   │   ├── useSpeechInput.js          # STT (dormant — reserved for future)
│   │   └── useKeyboardShortcuts.js    # Global keyboard event handlers
│   ├── utils/
│   │   ├── languages.js               # Language definitions + BCP-47 locales
│   │   ├── prompts.js                 # LLM prompt builders (translate/explain/context)
│   │   └── clipboard.js               # Clipboard write utility
│   ├── constants/
│   │   └── config.js                  # API endpoint, model names, UI constants
│   ├── App.jsx                        # Root component + toast orchestration
│   ├── main.jsx                       # React entry point
│   └── index.css                      # Global styles, design tokens, breakpoints
├── .env.example                       # Environment variable template
├── netlify.toml                       # Netlify build + function config + headers
├── vite.config.js                     # Vite + React + Tailwind plugin setup
├── eslint.config.js                   # ESLint flat config
└── package.json
```

---

## Local Setup

### Prerequisites

- **Node.js** ≥ 20 ([download](https://nodejs.org))
- **Netlify CLI** — required to run serverless functions locally
- **Groq API Key** — free at [console.groq.com](https://console.groq.com)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/velora.git
cd velora
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env
```

Open `.env` and add your key:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> **Important:** Never commit `.env` to Git. It is already in `.gitignore`.

### 4. Install Netlify CLI

```bash
npm install -g netlify-cli
```

### 5. Run the Development Server

```bash
netlify dev
```

This starts both the Vite frontend and the Netlify Functions emulator simultaneously. The app will be available at `http://localhost:8888`.

> **Why `netlify dev` and not `npm run dev`?**  
> `npm run dev` runs only the Vite frontend. The `/.netlify/functions/translate` endpoint does not exist in pure Vite — you'll get a 404 on every API call. `netlify dev` runs a local proxy that routes function calls correctly.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | ✅ Yes | Your Groq API key from [console.groq.com](https://console.groq.com) |

The API key is **only accessed server-side** inside `netlify/functions/translate.js`. It is never exposed to the browser.

---

## Netlify Deployment

### One-Click Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/velora)

### Manual Deployment

**1. Push to GitHub**

```bash
git add .
git commit -m "Initial deploy"
git push origin main
```

**2. Connect to Netlify**

- Go to [app.netlify.com](https://app.netlify.com)
- Click **Add new site → Import an existing project**
- Connect your GitHub repository

**3. Configure Build Settings**

Netlify auto-detects `netlify.toml`. No manual configuration needed.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Functions directory | `netlify/functions` |
| Node version | `20` |

**4. Add Environment Variable**

- Navigate to **Site Settings → Environment Variables**
- Add `GROQ_API_KEY` with your Groq API key
- Click **Deploy site**

---

## Challenges Solved

### 1. Robust LLM JSON Parsing

LLMs occasionally wrap JSON in markdown fences (` ```json `) or produce valid JSON buried inside natural language text. A naive `JSON.parse()` call would throw on every edge case.

**Solution:** Three-stage extraction pipeline in `translate.js`:
1. Direct `JSON.parse()` attempt
2. Strip markdown code fences, retry
3. Regex-extract the first `{...}` block from the raw string, retry
4. Return a 502 error if all three fail — no silent failures

### 2. Race Conditions on Mobile

On slow mobile connections, users might tap "Translate" twice before the first response arrives. This would fire two concurrent requests, and the last response to arrive would overwrite the first — causing the UI to render empty or stale content.

**Solution:** `useRef`-based in-flight guards (`loadingTranslateRef`, `loadingExplainRef`, `loadingContextRef`) in `useTranslation.js`. These guards survive React re-renders without causing additional renders — unlike `useState` guards which would themselves trigger re-renders and recreate the callbacks they're protecting.

### 3. Text-to-Speech Voice Fallback

The Web Speech API is deeply inconsistent across devices and browsers. A Tamil voice may not exist on Android Chrome, or voices may not have loaded yet when the user clicks "Listen."

**Solution:** `useSpeechOutput.js` implements a four-tier voice selection strategy:
1. Exact BCP-47 match (e.g. `ta-IN`)
2. Broad language match (e.g. any `ta-*` voice)
3. Regional fallback (e.g. `en-IN` for Tamil on devices without a Tamil voice)
4. System default voice

If voices haven't loaded yet, the speech request is queued and executed automatically once `speechSynthesis.onvoiceschanged` fires. A visible warning banner notifies the user when a fallback is active.

### 4. Responsive Layout Across 320px–2560px

A single layout must work identically on a 320px feature phone and a 2560px ultrawide monitor. The primary challenge was that the `<main>` element used an inline `clamp()` padding that could not be overridden by media queries (inline styles win the specificity battle).

**Solution:** Added a `layout-main` CSS class to the `<main>` element specifically to create a media-query override target. All mobile breakpoints (320px, 375px, 390px, 412px, 430px, 640px) are explicitly handled with `!important` overrides of the inline padding, reducing side gutters to 6–10px and expanding the workspace to 95–98% of viewport width.

### 5. Stale Closure in `useCallback`

Including `state.loadingTranslate` in `useCallback` dependency arrays causes React to recreate the callback on every loading state transition. This meant that by the time a slow network response returned, the function reference inside the closure was stale — the guard check was reading the wrong value.

**Solution:** Replaced all state-based loading guards with `useRef` values that are updated synchronously and read without causing re-renders.

---

## Screenshots

> *Screenshots will be added after the initial public release.*

| View | Description |
|---|---|
| Desktop — Translation | Full workspace with source and translated text side by side |
| Desktop — Explanation | Linguistic breakdown panel rendered below the translation |
| Desktop — Context | Cultural context analysis with tabbed interface |
| Mobile 390px | Full-width workspace with stacked language selectors |
| Mobile 320px | Compact layout at minimum supported width |

---

## Production Status

| Check | Status |
|---|---|
| ESLint | ✅ 0 errors, 0 warnings |
| Vite Build | ✅ Compiles in ~600ms |
| Bundle Size | ✅ 111 kB gzipped (JS), 3.3 kB (CSS) |
| Netlify Functions | ✅ Deployed and operational |
| API Integration | ✅ Groq API responding correctly |
| Mobile Layout | ✅ Verified at 320px, 375px, 390px, 412px, 430px |
| Security Headers | ✅ X-Frame-Options, X-Content-Type-Options, Referrer-Policy |
| Console Errors | ✅ None in production build |

---

## Future Improvements

- [ ] **Speech-to-Text Input** — Voice input pipeline (`useSpeechInput.js`) is implemented and isolated, ready to be re-enabled.
- [ ] **Translation History** — Store recent translations in `localStorage` with a history sidebar.
- [ ] **Batch Translation** — Accept multiple lines/paragraphs and translate them individually.
- [ ] **Export Functionality** — Export translation + explanation + context as PDF or Markdown.
- [ ] **Pronunciation Guide** — Add phonetic transcription / romanisation for non-Latin scripts.
- [ ] **Confidence Score** — Display a model-estimated confidence or alternative translations.
- [ ] **PWA Support** — Offline caching for the UI shell via a service worker.
- [ ] **Custom Glossary** — Allow users to define domain-specific vocabulary overrides.

---

## License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">

Built with React, Groq, and a focus on making languages accessible to everyone.

</div>
