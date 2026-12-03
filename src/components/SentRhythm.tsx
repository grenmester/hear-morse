import { MORSE, type Letter } from '../content/morse'
import type { Press, Verdict } from '../lib/keying'
import { schedule } from '../lib/timing'

function Strand({ label, taps, total }: { label: string; taps: { start: number; end: number; long: boolean }[]; total: number }) {
  return (
    <div className="sent-row">
      <span>{label}</span>
      <div className="sent-strand">
        {taps.map((tap, i) => (
          <i
            key={i}
            className={tap.long ? 'dah' : 'dit'}
            style={{ left: `${(100 * tap.start) / total}%`, width: `${(100 * (tap.end - tap.start)) / total}%` }}
          />
        ))}
      </div>
    </div>
  )
}

/** A sent letter's rhythm above the ideal one, on the same scale. */
export default function SentRhythm({ letter, presses, verdict }: { letter: Letter; presses: Press[]; verdict: Verdict }) {
  const { code, unit } = verdict
  const from = presses[0].start
  // Measured in dits, so only the proportions show.
  const sent = presses.map((p, i) => ({ start: (p.start - from) / unit, end: (p.end - from) / unit, long: code[i] === '-' }))
  const ideal = schedule(letter, 1.2, 1.2).map((m, i) => ({ ...m, long: MORSE[letter][i] === '-' }))
  const total = Math.max(sent[sent.length - 1].end, ideal[ideal.length - 1].end)
  return (
    <div className="sent" aria-hidden="true">
      <Strand label="you" taps={sent} total={total} />
      <Strand label="ideal" taps={ideal} total={total} />
    </div>
  )
}
