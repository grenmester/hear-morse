import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import LessonList from '../components/LessonList'
import { SITE } from '../content/site'
import { loadProgress, nextLessonId, resetProgress } from '../lib/progress'
import { useSettings } from '../lib/settings'
import { useTitle } from '../lib/useTitle'

export default function HomePage() {
  const [completed, setCompleted] = useState(loadProgress)
  const [confirming, setConfirming] = useState(false)
  const { change } = useSettings()
  const navigate = useNavigate()
  const next = `/learn/${nextLessonId(completed)}`
  useTitle(`${SITE.name} · learn morse code by ear`)

  const reset = () => {
    resetProgress()
    setCompleted([])
    setConfirming(false)
  }

  return (
    <div className="home">
      <h1>learn morse code by ear</h1>
      <p>five-minute lessons. no charts to memorize.</p>
      {completed.length === 0 ? (
        <Link to={next} className="primary" onClick={() => change({ sound: true })}>
          hear your first letter
        </Link>
      ) : (
        <Link to={next} className="primary">
          continue: lesson {nextLessonId(completed)}
        </Link>
      )}
      <button
        type="button"
        className="text-button"
        onClick={() => {
          change({ sound: false, showIt: true })
          navigate(next)
        }}
      >
        can't use sound? learn by sight
      </button>
      <LessonList completed={completed} />
      {completed.length > 0 &&
        (confirming ? (
          <p className="confirm">
            reset all progress?
            <button type="button" className="text-button" onClick={reset}>
              yes, reset
            </button>
            <button type="button" className="text-button" onClick={() => setConfirming(false)}>
              cancel
            </button>
          </p>
        ) : (
          <button type="button" className="text-button" onClick={() => setConfirming(true)}>
            reset progress
          </button>
        ))}
    </div>
  )
}
