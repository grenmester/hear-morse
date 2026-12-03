import { useMemo, useState, type ReactNode } from 'react'
import { changeSettings, loadSettings, SettingsContext, type Settings } from '../lib/settings'

export default function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(loadSettings)
  const value = useMemo(
    () => ({ settings, change: (change: Partial<Settings>) => setSettings(changeSettings(settings, change)) }),
    [settings],
  )
  return <SettingsContext value={value}>{children}</SettingsContext>
}
