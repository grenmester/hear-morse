import { useCallback, useEffect, useRef, useState } from 'react'
import { LEAD, playTones, soundAllowed, stopTones } from './audio'
import { useSettings } from './settings'
import { schedule } from './timing'

/**
 * Plays Morse. `shown` counts the tones started so far, for showing the rhythm in step.
 */
export function usePlayer() {
  const { settings } = useSettings()
  const { wpm, spacing, sound } = settings
  const [shown, setShown] = useState(Infinity)
  const [playing, setPlaying] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout)
    stopTones()
  }, [])

  const play = useCallback(
    (text: string, lead = LEAD) => {
      stop()
      if (!soundAllowed()) return
      const marks = schedule(text, wpm, spacing)
      playTones(marks, sound, lead)
      setShown(0)
      setPlaying(true)
      const at = (seconds: number, fn: () => void) => setTimeout(fn, (lead + seconds) * 1000)
      timers.current = marks.map((mark, i) => at(mark.start, () => setShown(i + 1)))
      timers.current.push(at(marks[marks.length - 1].end, () => setPlaying(false)))
    },
    [wpm, spacing, sound, stop],
  )

  /** Stops and lights every bead again. */
  const cancel = useCallback(() => {
    stop()
    setPlaying(false)
    setShown(Infinity)
  }, [stop])

  useEffect(() => stop, [stop])
  return { play, cancel, shown, playing }
}

export interface Prompt {
  text: string
  shown: number
  playing: boolean
  /** False until the first sound, which the browser may hold back until a tap. */
  started: boolean
  replay: () => void
}

/**
 * Plays `text` each time `turn` changes, and again when a setting does. `lead` is the silence
 * before it, in seconds, to keep it apart from the last sound.
 */
export function usePrompt(text: string, turn: unknown, lead?: number): Prompt {
  const { play, shown, playing } = usePlayer()
  const { showIt } = useSettings().settings
  const replay = useCallback(() => play(text), [play, text])
  useEffect(() => play(text, lead), [play, text, turn, lead, showIt])
  return { text, shown, playing, started: shown !== Infinity, replay }
}
