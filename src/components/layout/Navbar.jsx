import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'clamp(12px, 3vw, 20px) clamp(16px, 4vw, 32px)',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(4,6,15,0.7)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
          flexShrink: 0,
          boxShadow: '0 0 16px rgba(99,102,241,0.4)',
        }}>
          ◈
        </div>
        <div>
          <div style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            letterSpacing: '-0.02em',
            color: 'var(--text)',
          }}>
            Vel<span style={{ color: 'var(--plasma)' }}>ora</span>
          </div>
          <div className="navbar-subtitle" style={{
            fontSize: '0.65rem',
            color: 'var(--muted)',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            Language Intelligence Beyond Translation
          </div>
        </div>
      </div>

      {/* Right tag */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 20,
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.2)',
        flexShrink: 0,
      }}>
        <motion.div
          style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }}
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span style={{
          fontSize: '0.72rem',
          fontFamily: 'JetBrains Mono, monospace',
          color: 'var(--subtle)',
          letterSpacing: '0.06em',
        }}>
          GROQ · ONLINE
        </span>
      </div>
    </motion.nav>
  )
}
