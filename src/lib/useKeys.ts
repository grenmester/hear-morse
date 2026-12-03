import { useEffect, useRef } from 'react'

interface Keys {
  onLetter?: (letter: string) => void
  onSpace?: () => void
  onEnter?: () => void
  onBackspace?: () => void
}

/** Page-wide keys for a lesson. Focused buttons, links and menus keep their own Space and Enter. */
export function useKeys(keys: Keys) {
  const ref = useRef(keys)
  useEffect(() => {
    ref.current = keys
  })
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      const on = (selector: string) => e.target instanceof Element && !!e.target.closest(selector)
      const { onLetter, onSpace, onEnter, onBackspace } = ref.current
      if (on('select, dialog')) return
      if (e.key === ' ' && onSpace && !on('button, a')) {
        e.preventDefault()
        onSpace()
      } else if (e.key === 'Enter' && !on('button, a')) onEnter?.()
      else if (e.key === 'Backspace') onBackspace?.()
      else if (/^[a-z]$/i.test(e.key)) onLetter?.(e.key.toUpperCase())
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
}
