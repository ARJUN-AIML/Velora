import { useRef } from 'react'
import { MAX_CHARS } from '../../constants/config'

export default function TextInputArea({ value, onChange, onClear }) {
  const textareaRef = useRef(null)

  const remaining = MAX_CHARS - value.length
  const nearLimit = remaining < 200

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 200,
      padding: '16px',
      position: 'relative',
    }}>
      {/* Label */}
      <div style={{
        fontSize: '0.68rem',
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: 8,
      }}>
        Source Text
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={e => onChange(e.target.value.slice(0, MAX_CHARS))}
        placeholder="Enter text to translate…"
        style={{ flex: 1, minHeight: 140, fontSize: '1rem' }}
      />

      {/* Bottom bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
        paddingTop: 10,
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {/* Clear btn */}
          {value && (
            <button className="btn" onClick={onClear} style={{ padding: '6px 12px' }} title="Clear">
              ✕
            </button>
          )}
        </div>

        {/* Char count */}
        <span style={{
          fontSize: '0.72rem',
          fontFamily: 'JetBrains Mono, monospace',
          color: nearLimit ? '#f59e0b' : 'var(--muted)',
        }}>
          {value.length} / {MAX_CHARS}
        </span>
      </div>
    </div>
  )
}
