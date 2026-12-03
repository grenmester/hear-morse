interface Props<T extends string | number> {
  label: string
  options: readonly T[]
  value: T
  format: (option: T) => string
  onPick: (option: T) => void
}

/** A row of buttons where exactly one is chosen. */
export default function Choices<T extends string | number>({ label, options, value, format, onPick }: Props<T>) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onPick(option)}>
          {format(option)}
        </button>
      ))}
    </div>
  )
}
