import { useEffect, useRef, useState } from 'react'
import { SPACINGS, SPEEDS, useSettings } from '../lib/settings'

interface Props {
  label: string
  options: readonly (readonly [number, string])[]
  value: number
  onPick: (value: number) => void
}

function Choice({ label, options, value, onPick }: Props) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onPick(Number(e.target.value))}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  )
}

/** Opens over the page, above its button, so nothing moves. */
export default function SpeedSettings() {
  const { settings, change } = useSettings()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onPointer = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div ref={box}>
      <button type="button" className="text-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        speed
      </button>
      {open && (
        <div className="speed-panel">
          <Choice label="letter speed" options={SPEEDS} value={settings.wpm} onPick={(wpm) => change({ wpm })} />
          <Choice label="space between letters" options={SPACINGS} value={settings.spacing} onPick={(spacing) => change({ spacing })} />
        </div>
      )}
    </div>
  )
}
