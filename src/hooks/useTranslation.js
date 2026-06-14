import { useState, useCallback, useRef } from 'react'
import { API_ENDPOINT, GROQ_MODELS } from '../constants/config'

const initialState = {
  translation:      null,
  detectedLang:     null,
  explanation:      null,
  context:          null,
  loadingTranslate: false,
  loadingExplain:   false,
  loadingContext:   false,
  errorTranslate:   null,
  errorExplain:     null,
  errorContext:     null,
}

export function useTranslation() {
  const [sourceText, setSourceText] = useState('')
  const [sourceLang, setSourceLang] = useState('auto')
  const [targetLang, setTargetLang] = useState('ta')
  const [state, setState] = useState(initialState)
  const [activeInsight, setActiveInsight] = useState('explain')

  // ── Refs to avoid stale closures in async callbacks ──────────────────────────
  // These guard against double-firing on slow mobile connections
  const loadingTranslateRef = useRef(false)
  const loadingExplainRef   = useRef(false)
  const loadingContextRef   = useRef(false)

  const patch = useCallback((updates) => {
    setState(prev => ({ ...prev, ...updates }))
  }, [])

  // ─── Translate ──────────────────────────────────────────────────────────────
  const translate = useCallback(async () => {
    // Read current sourceText/sourceLang/targetLang through closure — these
    // are primitives so no stale-closure risk. Guard via ref not state.
    if (!sourceText.trim()) return
    if (loadingTranslateRef.current) return
    loadingTranslateRef.current = true

    patch({
      loadingTranslate: true,
      errorTranslate:   null,
      translation:      null,
      detectedLang:     null,
      explanation:      null,
      context:          null,
      errorExplain:     null,
      errorContext:     null,
    })

    try {
      const res = await fetch(API_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text:       sourceText,
          sourceLang,
          targetLang,
          mode:       'translate',
          model:      GROQ_MODELS.translation,
        }),
      })

      const raw = await res.text()
      let data
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        throw new Error(`Server returned invalid JSON: ${raw.slice(0, 80)}`)
      }

      if (!res.ok) throw new Error(data.error || 'Translation failed')

      patch({
        translation:      data.translation  ?? null,
        detectedLang:     data.detectedLang ?? null,
        loadingTranslate: false,
      })
    } catch (err) {
      patch({ errorTranslate: err.message, loadingTranslate: false })
    } finally {
      loadingTranslateRef.current = false
    }
  }, [sourceText, sourceLang, targetLang, patch])

  // ─── Explain ────────────────────────────────────────────────────────────────
  const explain = useCallback(async () => {
    if (loadingExplainRef.current) return
    loadingExplainRef.current = true

    patch({ loadingExplain: true, errorExplain: null, explanation: null })
    setActiveInsight('explain')

    try {
      const currentTranslation = state.translation
      if (!currentTranslation) throw new Error('No translation available')

      const res = await fetch(API_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text:        sourceText,
          translation: currentTranslation,
          targetLang,
          mode:        'explain',
          model:       GROQ_MODELS.explanation,
        }),
      })

      const raw = await res.text()
      let data
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        throw new Error(`Server returned invalid JSON: ${raw.slice(0, 80)}`)
      }

      if (!res.ok) throw new Error(data.error || 'Explanation failed')

      const explanation = data.explanation ?? data.Explanation ?? null
      patch({ explanation, loadingExplain: false })
    } catch (err) {
      patch({ errorExplain: err.message, loadingExplain: false })
    } finally {
      loadingExplainRef.current = false
    }
  }, [sourceText, state.translation, targetLang, patch])

  // ─── Context ────────────────────────────────────────────────────────────────
  const getContext = useCallback(async () => {
    if (loadingContextRef.current) return
    loadingContextRef.current = true

    patch({ loadingContext: true, errorContext: null, context: null })
    setActiveInsight('context')

    try {
      const currentTranslation = state.translation
      if (!currentTranslation) throw new Error('No translation available')

      const res = await fetch(API_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text:        sourceText,
          translation: currentTranslation,
          targetLang,
          mode:        'context',
          model:       GROQ_MODELS.context,
        }),
      })

      const raw = await res.text()
      let data
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        throw new Error(`Server returned invalid JSON: ${raw.slice(0, 80)}`)
      }

      if (!res.ok) throw new Error(data.error || 'Context analysis failed')

      const context = data.context ?? data.Context ?? null
      patch({ context, loadingContext: false })
    } catch (err) {
      patch({ errorContext: err.message, loadingContext: false })
    } finally {
      loadingContextRef.current = false
    }
  }, [sourceText, state.translation, targetLang, patch])

  // ─── Swap ───────────────────────────────────────────────────────────────────
  const swapLanguages = useCallback(() => {
    if (sourceLang === 'auto') return
    const prev = { source: sourceLang, target: targetLang, translation: state.translation }
    setSourceLang(prev.target)
    setTargetLang(prev.source)
    if (prev.translation) {
      setSourceText(prev.translation)
      setState(initialState)
    }
  }, [sourceLang, targetLang, state.translation])

  // ─── Reset ──────────────────────────────────────────────────────────────────
  const reset = useCallback(() => {
    setSourceText('')
    setState(initialState)
  }, [])

  return {
    sourceText, setSourceText,
    sourceLang, setSourceLang,
    targetLang, setTargetLang,
    activeInsight, setActiveInsight,
    ...state,
    translate,
    explain,
    getContext,
    swapLanguages,
    reset,
  }
}
