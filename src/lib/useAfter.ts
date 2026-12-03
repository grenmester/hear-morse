import { useCallback, useEffect, useRef } from 'react'

/**
 * Returns `after(ms, fn)`: one pending action at a time, dropped when `turn` changes or the
 * component goes away.
 */
export function useAfter(turn: unknown) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [turn])
  return useCallback((ms: number, fn: () => void) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(fn, ms)
  }, [])
}
