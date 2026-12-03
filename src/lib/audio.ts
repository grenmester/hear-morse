import type { Mark } from './timing'

const PITCH = 600
const VOLUME = 0.35
/** Tones fade in and out over this many seconds; hard edges click. */
const RAMP = 0.005
/** Shortest time, in seconds, between asking for a sound and its first tone. */
export const LEAD = 0.06

let context: AudioContext | null = null
let stopCurrent: (() => void) | null = null

/** Browsers only allow sound once the person has tapped or typed something. */
export function soundAllowed(): boolean {
  return navigator.userActivation?.hasBeenActive ?? true
}

/** Plays tones on the audio clock (timers would make the rhythm uneven), replacing any playing. */
export function playTones(marks: Mark[], audible: boolean, lead: number): void {
  stopTones()
  if (typeof AudioContext === 'undefined') return
  context ??= new AudioContext()
  if (context.state !== 'running') void context.resume()
  const start = context.currentTime + lead
  const volume = audible ? VOLUME : 0
  const tone = context.createOscillator()
  const gain = context.createGain()
  tone.frequency.value = PITCH
  gain.gain.value = 0
  for (const mark of marks) {
    gain.gain.setValueAtTime(0, start + mark.start)
    gain.gain.linearRampToValueAtTime(volume, start + mark.start + RAMP)
    gain.gain.setValueAtTime(volume, start + mark.end - RAMP)
    gain.gain.linearRampToValueAtTime(0, start + mark.end)
  }
  tone.connect(gain).connect(context.destination)
  tone.start(start)
  tone.stop(start + marks[marks.length - 1].end + RAMP)
  const clock = context
  stopCurrent = () => {
    const now = clock.currentTime
    gain.gain.cancelScheduledValues(now)
    gain.gain.setTargetAtTime(0, now, RAMP)
    tone.stop(now + RAMP * 8)
  }
}

export function stopTones(): void {
  stopCurrent?.()
  stopCurrent = null
}
