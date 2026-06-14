import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      style={{
        position: 'relative',
        zIndex: 10,
        borderTop: '1px solid var(--border)',
        background: 'rgba(4,6,15,0.7)',
        backdropFilter: 'blur(12px)',
        padding: 'clamp(20px, 4vw, 28px) clamp(16px, 4vw, 32px)',
      }}
    >
      <div style={{
        maxWidth: 900,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
      }}>

        {/* Left — brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13,
            flexShrink: 0,
            boxShadow: '0 0 12px rgba(99,102,241,0.3)',
          }}>
            ◈
          </div>
          <div>
            <div style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: '0.95rem',
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              lineHeight: 1.2,
            }}>
              Vel<span style={{ color: 'var(--plasma)' }}>ora</span>
            </div>
            <div style={{
              fontSize: '0.62rem',
              color: 'var(--muted)',
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginTop: 1,
            }}>
              Language Intelligence Beyond Translation
            </div>
          </div>
        </div>

        {/* Right — powered by */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          padding: '5px 12px',
          borderRadius: 20,
          background: 'rgba(99,102,241,0.06)',
          border: '1px solid rgba(99,102,241,0.15)',
        }}>
          <span style={{
            fontSize: '0.68rem',
            fontFamily: 'JetBrains Mono, monospace',
            color: 'var(--muted)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}>
            Powered by
          </span>
          <span style={{
            fontSize: '0.75rem',
            fontFamily: 'Syne, sans-serif',
            fontWeight: 600,
            color: 'var(--subtle)',
            letterSpacing: '0.02em',
          }}>
            Groq
          </span>
          <motion.div
            style={{ width: 5, height: 5, borderRadius: '50%', background: '#f97316', flexShrink: 0 }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </div>

      </div>
    </motion.footer>
  )
}
