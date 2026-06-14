import { useEffect } from 'react'

/**
 * Registers global keyboard shortcuts for Velora.
 *
 * Ctrl+Enter       → translate  (only when sourceText has content)
 * Ctrl+Shift+C     → copy translation (only when translation exists)
 *
 * Guards:
 * - Never fires when focus is inside an <input> or <select> (only textarea is allowed,
 *   and Ctrl+Enter there is a deliberate "submit" gesture, not normal typing)
 * - Checks canTranslate / canCopy before calling handlers
 */
export function useKeyboardShortcuts({ onTranslate, onCopy, canTranslate, canCopy }) {
  useEffect(() => {
    const handler = (e) => {
      // Ignore inside inputs and selects (but allow textarea — Ctrl+Enter is intentional there)
      const tag = document.activeElement?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'select') return

      const ctrl = e.ctrlKey || e.metaKey

      // Enter or Ctrl+Enter (without Shift) → Translate
      if (e.key === 'Enter' && !e.shiftKey) {
        if (!canTranslate) return
        e.preventDefault()
        onTranslate()
        return
      }

      // Ctrl+Shift+C → Copy translation
      if (ctrl && e.shiftKey && e.key === 'C') {
        if (!canCopy) return
        e.preventDefault()
        onCopy()
        return
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onTranslate, onCopy, canTranslate, canCopy])
}
