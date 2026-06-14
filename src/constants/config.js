// ─── Groq Model Config ────────────────────────────────────────────────────────
// Change model names here — never hardcoded elsewhere
export const GROQ_MODELS = {
  translation: 'llama-3.3-70b-versatile',
  explanation: 'llama-3.3-70b-versatile',
  context:     'llama-3.3-70b-versatile',
}

// ─── API ──────────────────────────────────────────────────────────────────────
export const API_ENDPOINT = '/.netlify/functions/translate'

// ─── UI Limits ────────────────────────────────────────────────────────────────
export const MAX_CHARS = 2000
export const DEBOUNCE_MS = 300
