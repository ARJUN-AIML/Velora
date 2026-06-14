import { motion } from 'framer-motion'
import LoadingOrb from '../ui/LoadingOrb'

export default function ExplanationCard({ explanation, loading, error }) {
  if (loading) {
    return (
      <div style={{ padding: '28px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <LoadingOrb size={18} variant="explain" />
      </div>
    )
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
        style={{
          margin: '16px',
          padding: '12px 16px',
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderLeft: '3px solid rgba(239,68,68,0.5)',
          borderRadius: 10,
        }}
      >
        <div style={{ color: '#f87171', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4, fontFamily: 'JetBrains Mono, monospace' }}>
          {error === 'Unexpected model response' ? 'UNEXPECTED RESPONSE' : 'ANALYSIS FAILED'}
        </div>
        <div style={{ color: '#fca5a5', fontSize: '0.85rem' }}>{error}</div>
        <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: 6 }}>Try again after a moment.</div>
      </motion.div>
    )
  }

  if (!explanation) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ padding: '20px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: 'rgba(99,102,241,0.15)',
          border: '1px solid rgba(99,102,241,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.875rem',
        }}>
          ⚡
        </div>
        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>
          Linguistic Analysis
        </span>
      </div>
      <p style={{
        color: 'var(--subtle)',
        fontSize: '0.9rem',
        lineHeight: 1.75,
        borderLeft: '2px solid rgba(99,102,241,0.4)',
        paddingLeft: 14,
      }}>
        {explanation}
      </p>
    </motion.div>
  )
}
