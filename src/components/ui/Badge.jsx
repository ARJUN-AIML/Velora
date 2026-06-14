import { motion } from 'framer-motion'

export default function Badge({ label, icon }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '3px 10px',
        borderRadius: 20,
        background: 'rgba(99,102,241,0.12)',
        border: '1px solid rgba(99,102,241,0.3)',
        fontSize: '0.75rem',
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--plasma)',
        letterSpacing: '0.02em',
      }}
    >
      {icon && <span>{icon}</span>}
      {label}
    </motion.span>
  )
}
