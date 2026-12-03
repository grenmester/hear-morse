import { useCallback, useEffect, useRef, useState } from 'react'
import { keyDown, keyUp } from './audio'
import type { Press } from './keying'

/** Silence, in dits, that ends a letter: short once it has enough taps, patient until then. */
const DONE_GAP = 3
const THINKING_GAP = 8
const MIN_DONE_MS = 350
const MIN_THINKING_MS = 1000

interface Options {
  /** Taps the expected letter has. */
  expected: number
  dit: number
  sound: boolean
  disabled: boolean
  onLetter: (presses: Press[]) => void
}

/** A Morse key: press and release it (or hold the space bar), and it hands over finished letters. */
export function useKeyer(options: Options) {
  const [down, setDown] = useState(false)
  const [presses, setPresses] = useState<Press[]>([])
  const startedAt = useRef<number | null>(null)
  const taps = useRef<Press[]>([])
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const latest = useRef(options)
  useEffect(() => {
    latest.current = options
  })

  const press = useCallback(() => {
    if (startedAt.current !== null || latest.current.disabled) return
    clearTimeout(timer.current)
    startedAt.current = performance.now()
    keyDown(latest.current.sound)
    setDown(true)
  }, [])

  const release = useCallback(() => {
    if (startedAt.current === null) return
    keyUp()
    taps.current = [...taps.current, { start: startedAt.current, end: performance.now() }]
    startedAt.current = null
    setDown(false)
    setPresses(taps.current)
    const { expected, dit } = latest.current
    const enough = taps.current.length >= expected
    const wait = enough ? Math.max(MIN_DONE_MS, DONE_GAP * dit) : Math.max(MIN_THINKING_MS, THINKING_GAP * dit)
    timer.current = setTimeout(() => {
      const letter = taps.current
      taps.current = []
      setPresses([])
      latest.current.onLetter(letter)
    }, wait)
  }, [])

  useEffect(() => {
    // Other buttons, links, menus and text boxes keep their own space bar.
    const ours = (e: KeyboardEvent) => {
      const target = e.target instanceof Element ? e.target : null
      return e.key === ' ' && !target?.closest('button:not(.key), a, select, textarea, dialog')
    }
    const onDown = (e: KeyboardEvent) => {
      if (!ours(e)) return
      e.preventDefault()
      if (!e.repeat) press()
    }
    const onUp = (e: KeyboardEvent) => {
      if (e.key === ' ') release()
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('blur', release)
      clearTimeout(timer.current)
      keyUp()
    }
  }, [press, release])

  return { down, presses, press, release }
}
