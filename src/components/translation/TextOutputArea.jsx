import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSpeechOutput } from '../../hooks/useSpeechOutput'
import { copyToClipboard } from '../../utils/clipboard'
import LoadingOrb from '../ui/LoadingOrb'
import { getLocale } from '../../utils/languages'

// Subtle keyboard hint badge
function KbdHint({ keys }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, marginLeft: 5 }}>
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

export default function TextOutputArea({ translation, loading, error, targetLang, onToast }) {
  const { speaking, loadingVoice, voiceWarning, supported: ttsSupported, speak, stop } = useSpeechOutput()
  const [copied, setCopied] = useState(false)

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  const handleCopy = async () => {
    if (!translation) return
    const ok = await copyToClipboard(translation)
    if (ok) {
      setCopied(true)
      onToast?.('Translation copied', 'success')
      setTimeout(() => setCopied(false), 2000)
    } else {
      onToast?.('Copy failed — try selecting text manually', 'error')
    }
  }

  const handleTTS = () => {
    if (!translation) return
    if (speaking) {
      stop()
      onToast?.('Playback stopped', 'info')
    } else {
      speak(translation, getLocale(targetLang))
      onToast?.('Playing translation…', 'info')
    }
  }

  return (
    <div
      className="translation-output-area"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 200,
        padding: '16px',
        borderLeft: '1px solid var(--border)',
        position: 'relative',
      }}
    >
      {/* Label */}
      <div style={{
        fontSize: '0.68rem',
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: 8,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}>
        Translation
        {loading && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ color: 'var(--plasma)', fontSize: '0.6rem' }}
          >
            ◈
          </motion.span>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minHeight: 140, display: 'flex', alignItems: loading ? 'center' : 'flex-start' }}>
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <LoadingOrb size={20} variant="translate" />
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
              style={{
                width: '100%',
                padding: '12px 14px',
                background: 'rgba(239,68,68,0.07)',
                borderRadius: 10,
                border: '1px solid rgba(239,68,68,0.2)',
                borderLeft: '3px solid rgba(239,68,68,0.5)',
              }}
            >
              <div style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4, fontFamily: 'JetBrains Mono, monospace' }}>
                {error === 'Unexpected model response' ? 'UNEXPECTED RESPONSE' : 'TRANSLATION FAILED'}
              </div>
              <div style={{ color: '#fca5a5', fontSize: '0.85rem', lineHeight: 1.5 }}>{error}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: 8 }}>
                Check your connection and try again.
              </div>
            </motion.div>
          ) : translation ? (
            <motion.div
              key="translation"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ color: 'var(--text)', fontSize: '1rem', lineHeight: 1.7, width: '100%', wordBreak: 'break-word' }}
            >
              {translation}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 10, width: '100%', minHeight: 120,
              }}
            >
              <motion.div
                animate={{ opacity: [0.2, 0.45, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'rgba(99,102,241,0.08)',
                  border: '1px solid rgba(99,102,241,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem',
                }}
              >
                ◈
              </motion.div>
              <span style={{ color: 'var(--muted)', fontSize: '0.85rem', fontFamily: 'DM Sans, sans-serif', textAlign: 'center' }}>
                Translation will appear here
              </span>
              <span style={{ color: 'var(--muted)', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', opacity: 0.6 }}>
                {isTouch ? 'Tap Translate to begin' : 'Enter text and press Translate'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom bar */}
      {translation && (
        <motion.div
          initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          style={{
            display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, paddingTop: 10,
            borderTop: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <motion.button
              className="btn"
              onClick={handleCopy}
              whileTap={{ scale: 0.93 }}
              style={{
                padding: '6px 12px',
                color: copied ? '#a78bfa' : 'var(--subtle)',
                borderColor: copied ? 'rgba(167,139,250,0.4)' : 'var(--border)',
                background: copied ? 'rgba(167,139,250,0.08)' : 'var(--glass)',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
              }}
              title="Copy translation"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span key="copied" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    ✓ Copied
                  </motion.span>
                ) : (
                  <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    ⧉ Copy
                    {!isTouch && <KbdHint keys={['⌃', '⇧', 'C']} />}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {ttsSupported && (
              <button
                className="btn"
                onClick={handleTTS}
                disabled={loadingVoice}
                style={{
                  padding: '6px 12px',
                  color: speaking ? '#f59e0b' : 'var(--subtle)',
                  borderColor: speaking ? 'rgba(245,158,11,0.4)' : 'var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
                title={speaking ? 'Stop speaking' : 'Listen to translation'}
              >
                {loadingVoice ? (
                  <><LoadingOrb size={14} variant="translate" /> Loading...</>
                ) : speaking ? '⏹ Stop' : '▶ Listen'}
              </button>
            )}
          </div>
          
          {voiceWarning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                color: '#f59e0b',
                fontSize: '0.75rem',
                fontFamily: 'DM Sans, sans-serif',
                display: 'flex',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 6,
                marginTop: 4,
                padding: '6px 10px',
                background: 'rgba(245,158,11,0.08)',
                borderRadius: 6,
                border: '1px solid rgba(245,158,11,0.2)',
                lineHeight: 1.4,
                overflowWrap: 'break-word',
                wordBreak: 'break-word',
              }}
            >
              <span style={{ flexShrink: 0 }}>⚠️</span>
              <span>{voiceWarning}</span>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  )
}
