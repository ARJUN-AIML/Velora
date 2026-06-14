import { useState } from 'react'
import { motion } from 'framer-motion'

export default function SwapButton({ onClick, disabled }) {
  const [spinning, setSpinning] = useState(false)

  const handle = () => {
    if (disabled || spinning) return
    setSpinning(true)
    onClick()
    setTimeout(() => setSpinning(false), 400)
  }

  return (
    <motion.button
      onClick={handle}
      whileHover={{ scale: disabled ? 1 : 1.1 }}
      whileTap={{ scale: disabled ? 1 : 0.92 }}
      style={{
        width: 40, height: 40,
        borderRadius: '50%',
        border: '1px solid var(--border2)',
        background: 'rgba(99,102,241,0.1)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: disabled ? 'var(--muted)' : 'var(--plasma)',
        fontSize: '1rem',
        opacity: disabled ? 0.4 : 1,
        flexShrink: 0,
        transition: 'background 0.2s',
      }}
    >
      <motion.span
        animate={{ rotate: spinning ? 180 : 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{ display: 'inline-block', lineHeight: 1 }}
      >
        ⇄
      </motion.span>
    </motion.button>
  )
}
