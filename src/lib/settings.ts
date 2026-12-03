import { createContext, use } from 'react'
import { storageKey } from '../content/site'
import { readJson, writeJson } from './storage'

export const SPEEDS = [
  [15, '15 wpm'],
  [18, '18 wpm'],
  [20, '20 wpm'],
  [25, '25 wpm'],
] as const

/** Overall speeds, which set the gaps between letters. */
export const SPACINGS = [
  [5, 'very long'],
  [8, 'long'],
  [12, 'medium'],
  [99, 'none added'],
] as const

export interface Settings {
  wpm: number
  spacing: number
  sound: boolean
  /** Show the rhythm as beads while it plays. */
  showIt: boolean
}

const KEY = storageKey('settings')
const DEFAULTS: Settings = { wpm: 20, spacing: 8, sound: true, showIt: false }

export function loadSettings(): Settings {
  const saved = (readJson(KEY) ?? {}) as Partial<Settings>
  const choice = (options: readonly (readonly [number, string])[], value: unknown, fallback: number) =>
    options.some(([v]) => v === value) ? (value as number) : fallback
  const sound = saved.sound !== false
  return {
    wpm: choice(SPEEDS, saved.wpm, DEFAULTS.wpm),
    spacing: choice(SPACINGS, saved.spacing, DEFAULTS.spacing),
    sound,
    showIt: !sound || saved.showIt === true,
  }
}

/** Applies and saves a change. With sound off, "show it" comes on, and the other way round. */
export function changeSettings(settings: Settings, change: Partial<Settings>): Settings {
  const next = { ...settings, ...change }
  if (!next.sound && !next.showIt) {
    if (change.sound === false) next.showIt = true
    else next.sound = true
  }
  writeJson(KEY, next)
  return next
}

export const SettingsContext = createContext<{ settings: Settings; change: (change: Partial<Settings>) => void }>({
  settings: DEFAULTS,
  change: () => {},
})

export const useSettings = () => use(SettingsContext)
