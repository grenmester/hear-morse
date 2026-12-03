import { useState } from 'react'
import { Navigate, useParams } from 'react-router'
import LessonSidebar from '../components/LessonSidebar'
import SpeedSettings from '../components/SpeedSettings'
import { lessonFromParam, lessonName, type Lesson } from '../content/course'
import { SITE } from '../content/site'
import { loadProgress, setComplete } from '../lib/progress'
import { useTitle } from '../lib/useTitle'
import CopyStep from './lesson/CopyStep'
import DrillStep from './lesson/DrillStep'
import MeetStep from './lesson/MeetStep'
import PracticeStep from './lesson/PracticeStep'

const STEPS = ['meet', 'drill', 'copy', 'practice'] as const
type Step = (typeof STEPS)[number]

export default function LessonPage() {
  const lesson = lessonFromParam(useParams().id)
  if (!lesson) return <Navigate to="/" replace />
  // Start fresh for each lesson.
  return <LessonFlow key={lesson.id} lesson={lesson} />
}

function LessonFlow({ lesson }: { lesson: Lesson }) {
  // `run` changes on every visit to a step, so opening it again starts it over.
  const [{ step, run }, setPlace] = useState<{ step: Step; run: number }>({ step: 'meet', run: 0 })
  const [completed, setCompleted] = useState(loadProgress)
  const [listOpen, setListOpen] = useState(false)
  const goTo = (next: Step) => setPlace({ step: next, run: run + 1 })
  const mark = (complete: boolean) => setCompleted(setComplete(lesson.id, complete))
  const done = completed.includes(lesson.id)
  useTitle(`${lessonName(lesson)} · ${SITE.name}`)

  return (
    <div className="lesson">
      <header>
        <h1>{lessonName(lesson)}</h1>
        <button type="button" className="text-button" aria-haspopup="dialog" onClick={() => setListOpen(true)}>
          all lessons
        </button>
      </header>
      {listOpen && <LessonSidebar completed={completed} current={lesson.id} onClose={() => setListOpen(false)} />}
      <ol className="steps" aria-label="parts of this lesson">
        {STEPS.map((s) => (
          <li key={s}>
            <button type="button" aria-current={s === step ? 'step' : undefined} onClick={() => goTo(s)}>
              {s}
            </button>
          </li>
        ))}
      </ol>
      {step === 'meet' && <MeetStep key={run} lesson={lesson} onDone={() => goTo('drill')} />}
      {step === 'drill' && <DrillStep key={run} lesson={lesson} onDone={() => goTo('copy')} onAgain={() => goTo('drill')} />}
      {step === 'copy' && <CopyStep key={run} lesson={lesson} onComplete={() => mark(true)} onPractice={() => goTo('practice')} />}
      {step === 'practice' && <PracticeStep key={run} lesson={lesson} onAgain={() => goTo('practice')} />}
      <div className="lesson-tools">
        <button type="button" className="mark" onClick={() => mark(!done)}>
          {done ? 'mark not complete' : 'mark complete'}
        </button>
        <SpeedSettings />
      </div>
    </div>
  )
}
