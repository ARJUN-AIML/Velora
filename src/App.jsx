import { useState, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import NeuralBackground from './components/layout/NeuralBackground'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WorkspaceCard from './components/layout/WorkspaceCard'
import Toast from './components/ui/Toast'
import { useTranslation } from './hooks/useTranslation'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { copyToClipboard } from './utils/clipboard'

export default function App() {
  const translation = useTranslation()
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }

  // Toast triggers on state changes
  const prevTranslation     = useRef(null)
  const prevErrorTranslate  = useRef(null)
  const prevErrorExplain    = useRef(null)
  const prevErrorContext     = useRef(null)

  useEffect(() => {
    if (translation.translation && translation.translation !== prevTranslation.current) {
      showToast('Translation complete', 'success')
    }
    prevTranslation.current = translation.translation
  }, [translation.translation])

  useEffect(() => {
    if (translation.errorTranslate && translation.errorTranslate !== prevErrorTranslate.current) {
      showToast(translation.errorTranslate, 'error')
    }
    prevErrorTranslate.current = translation.errorTranslate
  }, [translation.errorTranslate])

  useEffect(() => {
    if (translation.errorExplain && translation.errorExplain !== prevErrorExplain.current) {
      showToast(translation.errorExplain, 'error')
    }
    prevErrorExplain.current = translation.errorExplain
  }, [translation.errorExplain])

  useEffect(() => {
    if (translation.errorContext && translation.errorContext !== prevErrorContext.current) {
      showToast(translation.errorContext, 'error')
    }
    prevErrorContext.current = translation.errorContext
  }, [translation.errorContext])

  const handleKeyboardCopy = async () => {
    if (!translation.translation) return
    const ok = await copyToClipboard(translation.translation)
    if (ok) showToast('Translation copied', 'success')
    else showToast('Copy failed — try selecting text manually', 'error')
  }

  useKeyboardShortcuts({
    onTranslate: translation.translate,
    onCopy: handleKeyboardCopy,
    canTranslate: !!translation.sourceText?.trim() && !translation.loadingTranslate,
    canCopy: !!translation.translation,
  })

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <NeuralBackground />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />

        <main
          className="layout-container layout-main"
          style={{
            margin: '0 auto',
            padding: 'clamp(12px, 3vw, 28px) clamp(12px, 4vw, 20px) clamp(16px, 3vw, 32px)',
            width: '100%',
            flex: 1,
          }}
        >
          {/* Hero text */}
          <div className="hero-section">
            <h1 className="hero-title" style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--text)',
              lineHeight: 1.15,
              marginBottom: 6,
            }}>
              Understand any language,{' '}
              <span style={{
                background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                instantly
              </span>
            </h1>
            <p className="hero-subtitle" style={{
              color: 'var(--muted)',
              fontSize: 'clamp(0.82rem, 1.5vw, 0.95rem)',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.01em',
            }}>
              Neural-powered translation · Linguistic explanation · Cultural context
            </p>
          </div>

          {/* Unified Workspace */}
          <WorkspaceCard
            sourceText={translation.sourceText}
            setSourceText={translation.setSourceText}
            sourceLang={translation.sourceLang}
            setSourceLang={translation.setSourceLang}
            targetLang={translation.targetLang}
            setTargetLang={translation.setTargetLang}
            translation={translation.translation}
            detectedLang={translation.detectedLang}
            loadingTranslate={translation.loadingTranslate}
            loadingExplain={translation.loadingExplain}
            loadingContext={translation.loadingContext}
            errorTranslate={translation.errorTranslate}
            translate={translation.translate}
            explain={translation.explain}
            getContext={translation.getContext}
            swapLanguages={translation.swapLanguages}
            reset={translation.reset}
            onToast={showToast}
            explanation={translation.explanation}
            errorExplain={translation.errorExplain}
            context={translation.context}
            errorContext={translation.errorContext}
            activeInsight={translation.activeInsight}
            setActiveInsight={translation.setActiveInsight}
          />
        </main>

        <Footer />
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
