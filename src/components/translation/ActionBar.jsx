import { motion, AnimatePresence } from 'framer-motion'
import LoadingOrb from '../ui/LoadingOrb'

// Subtle keyboard hint badge
function KbdHint({ keys }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, marginLeft: 6 }}>
      {keys.map((k, i) => (
        <kbd key={i} style={{
          display: 'inline-block',
          padding: '1px 5px',
          borderRadius: 4,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.62rem',
          color: 'var(--muted)',
          lineHeight: 1.5,
          letterSpacing: 0,
        }}>
          {k}
        </kbd>
      ))}
    </span>
  )
}

export default function ActionBar({
  onTranslate, onExplain, onContext,
  loadingTranslate, loadingExplain, loadingContext,
  canExplain, sourceText,
}) {
  const noText = !sourceText?.trim()
  // Detect touch device — hide kbd hints on mobile
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  return (
    <div className="action-bar">
      {/* Translate */}
      <motion.button
        className="btn btn-primary"
        onClick={onTranslate}
        disabled={noText || loadingTranslate}
        whileTap={{ scale: 0.96 }}
        style={{ minWidth: 130, display: 'inline-flex', alignItems: 'center', gap: 6 }}
      >
        <AnimatePresence mode="wait">
          {loadingTranslate ? (
            <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <LoadingOrb size={13} />
              <span>Translating…</span>
            </motion.span>
          ) : (
            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              ◈ Translate
              {!isTouch && !noText && <KbdHint keys={['↵']} />}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Explain */}
      <motion.div
        animate={{ opacity: canExplain ? 1 : 0.3, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <button
          className="btn"
          onClick={onExplain}
          disabled={!canExplain || loadingExplain}
          style={{ minWidth: 100 }}
          title={!canExplain ? 'Translate first to unlock' : 'Linguistic analysis'}
        >
          {loadingExplain ? <LoadingOrb size={12} variant="explain" /> : <>⚡ Explain</>}
        </button>
      </motion.div>

      {/* Context */}
      <motion.div
        animate={{ opacity: canExplain ? 1 : 0.3, scale: 1 }}
        transition={{ duration: 0.25, delay: 0.05 }}
      >
        <button
          className="btn"
          onClick={onContext}
          disabled={!canExplain || loadingContext}
          style={{ minWidth: 100 }}
          title={!canExplain ? 'Translate first to unlock' : 'Cultural context analysis'}
        >
          {loadingContext ? <LoadingOrb size={12} variant="context" /> : <>◎ Context</>}
        </button>
      </motion.div>

      {/* Contextual hints */}
      <AnimatePresence>
        {noText && (
          <motion.span
            key="no-text"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace', width: '100%' }}
          >
            Enter text above to begin
          </motion.span>
        )}
        {!noText && !canExplain && !loadingTranslate && (
          <motion.span
            key="no-translation"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'JetBrains Mono, monospace', width: '100%' }}
          >
            Translate first → unlock Explain & Context
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
