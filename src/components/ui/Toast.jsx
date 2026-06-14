import { useEffect } from 'react'
import { motion } from 'framer-motion'

const CONFIG = {
  success: {
    bg: 'rgba(99,102,241,0.15)',
    border: 'rgba(99,102,241,0.4)',
    icon: '✓',
    iconColor: '#a78bfa',
    duration: 2800,
  },
  error: {
    bg: 'rgba(239,68,68,0.12)',
    border: 'rgba(239,68,68,0.35)',
    icon: '⚠',
    iconColor: '#f87171',
    duration: 4000,
  },
  info: {
    bg: 'rgba(167,139,250,0.12)',
    border: 'rgba(167,139,250,0.35)',
    icon: '◈',
    iconColor: 'var(--plasma)',
    duration: 3000,
  },
}

export default function Toast({ message, type = 'success', onClose }) {
  const c = CONFIG[type] || CONFIG.info

  useEffect(() => {
    const t = setTimeout(onClose, c.duration)
    return () => clearTimeout(t)
  }, [onClose, c.duration])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      style={{
        position: 'fixed',
        bottom: 28,
        left: '50%',
        x: '-50%',
        background: c.bg,
        border: `1px solid ${c.border}`,
        backdropFilter: 'blur(20px)',
        borderRadius: 14,
        padding: '11px 22px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        zIndex: 9999,
        whiteSpace: 'nowrap',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
        cursor: 'pointer',
        maxWidth: 'calc(100vw - 40px)',
      }}
      onClick={onClose}
    >
      <motion.span
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.05 }}
        style={{ fontSize: '0.95rem', fontWeight: 700, color: c.iconColor, lineHeight: 1 }}
      >
        {c.icon}
      </motion.span>
      <span style={{
        fontSize: '0.875rem',
        color: 'var(--text)',
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: 500,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {message}
      </span>
    </motion.div>
  )
}
