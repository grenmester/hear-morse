import { MORSE, type Letter } from '../content/morse'

// jsdom has no Web Audio. This fake records the volume changes the app schedules, so tests can
// work out what a listener would hear.
interface Tone {
  start: number
  end: number
}

let sounds: FakeGain[] = []

class FakeGain {
  tones: Tone[] = []
  gain = {
    value: 1,
    setValueAtTime: () => {},
    cancelScheduledValues: () => {},
    setTargetAtTime: () => {},
    linearRampToValueAtTime: (value: number, time: number) => {
      if (value > 0) this.tones.push({ start: time, end: time })
      else if (this.tones.length) this.tones[this.tones.length - 1].end = time
    },
  }
  connect(node: unknown) {
    return node
  }
}

class FakeAudioContext {
  state = 'running'
  destination = {}
  get currentTime() {
    return performance.now() / 1000
  }
  resume() {
    return Promise.resolve()
  }
  createGain() {
    const gain = new FakeGain()
    sounds.push(gain)
    return gain
  }
  createOscillator() {
    return { frequency: { value: 0 }, connect: (node: unknown) => node, start: () => {}, stop: () => {} }
  }
}

export function installFakeAudio() {
  sounds = []
  globalThis.AudioContext = FakeAudioContext as unknown as typeof AudioContext
}

/** How many sounds have been played. */
export const playCount = () => sounds.length

/** The letters in the latest sound, decoded by its rhythm. Empty if it was silent. */
export function heard(): string {
  const tones = sounds.at(-1)?.tones ?? []
  if (!tones.length) return ''
  const dit = 0.06 // 20 wpm
  let code = ''
  tones.forEach((tone, i) => {
    if (i && tone.start - tones[i - 1].end > dit * 2) code += ' '
    code += tone.end - tone.start > dit * 2 ? '-' : '.'
  })
  const letters = Object.keys(MORSE) as Letter[]
  return code
    .split(' ')
    .map((c) => letters.find((l) => MORSE[l] === c) ?? '?')
    .join('')
}
