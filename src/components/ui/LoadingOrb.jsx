import { motion } from 'framer-motion'

// Rotating label messages per operation type
const LOADING_MESSAGES = {
  translate: [
    'Processing neural pathways…',
    'Mapping linguistic structures…',
    'Resolving semantic patterns…',
  ],
  explain: [
    'Analyzing linguistic structure…',
    'Parsing grammar topology…',
    'Extracting language signatures…',
  ],
  context: [
    'Analyzing cultural context…',
    'Mapping cultural coordinates…',
    'Reading between the lines…',
  ],
}

export default function LoadingOrb({ size = 20, label = '', variant = '' }) {
  const messages = LOADING_MESSAGES[variant]
  const displayLabel = label || (messages ? messages[0] : '')

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: `1.5px solid`,
              borderColor: i === 0 ? '#6366f1' : i === 1 ? '#8b5cf6' : '#a78bfa',
            }}
            animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.6, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        <motion.div
          style={{
            position: 'absolute',
            inset: '25%',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
          }}
          animate={{ scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      {displayLabel && (
        <motion.span
          key={displayLabel}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            color: 'var(--muted)',
            fontSize: '0.82rem',
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.02em',
          }}
        >
          {displayLabel}
        </motion.span>
      )}
    </div>
  )
}
