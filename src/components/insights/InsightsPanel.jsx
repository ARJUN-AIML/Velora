import { motion, AnimatePresence } from 'framer-motion'
import ExplanationCard from './ExplanationCard'
import ContextCard from './ContextCard'

const TABS = [
  { id: 'explain', label: '⚡ Explanation' },
  { id: 'context', label: '◎ Context'     },
]

export default function InsightsPanel({
  explanation, loadingExplain, errorExplain,
  context,     loadingContext, errorContext,
  activeTab,   onTabChange,
}) {
  // Only show panel if any insight data/loading exists
  const hasContent = explanation || loadingExplain || errorExplain ||
                     context     || loadingContext  || errorContext
  if (!hasContent) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Divider line within the shared workspace card */}
      <div style={{ borderTop: '1px solid var(--border)' }} />

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: 4,
        padding: '12px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              padding: '7px 16px',
              borderRadius: 8,
              border: activeTab === tab.id
                ? '1px solid rgba(99,102,241,0.4)'
                : '1px solid transparent',
              background: activeTab === tab.id
                ? 'rgba(99,102,241,0.12)'
                : 'transparent',
              color: activeTab === tab.id ? 'var(--plasma)' : 'var(--muted)',
              fontSize: '0.85rem',
              fontWeight: activeTab === tab.id ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'explain' && (
          <motion.div
            key="explain"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ExplanationCard
              explanation={explanation}
              loading={loadingExplain}
              error={errorExplain}
            />
          </motion.div>
        )}
        {activeTab === 'context' && (
          <motion.div
            key="context"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ContextCard
              context={context}
              loading={loadingContext}
              error={errorContext}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
