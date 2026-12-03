import { useSettings } from '../lib/settings'

function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="switch" onClick={() => onChange(!on)}>
      <span className="track" aria-hidden="true" />
      {label}
    </button>
  )
}

/** Choose to listen, to watch the rhythm, or both. */
export default function SoundSwitches({ soundOnly = false }: { soundOnly?: boolean }) {
  const { settings, change } = useSettings()
  return (
    <div className="switches">
      <Switch label="sound" on={settings.sound} onChange={(sound) => change({ sound })} />
      {!soundOnly && <Switch label="show it" on={settings.showIt} onChange={(showIt) => change({ showIt })} />}
    </div>
  )
}
