import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { COURSE, lessonName } from '../content/course'
import Bead from './Bead'

/** Every lesson, strung in order. Finished ones are gold with a tick. */
export default function LessonList({ completed, current }: { completed: number[]; current?: number }) {
  return (
    <nav className="lesson-list" aria-label="lessons">
      <ol>
        {COURSE.map((lesson) => {
          const done = completed.includes(lesson.id)
          return (
            <li key={lesson.id} style={{ '--size': lesson.letters.length } as CSSProperties}>
              <Link
                to={`/learn/${lesson.id}`}
                aria-label={`${lessonName(lesson)}${done ? ', completed' : ''}`}
                aria-current={lesson.id === current ? 'page' : undefined}
              >
                {lesson.letters.map((l) => (
                  <Bead key={l} look={done ? 'gold' : undefined}>
                    {l}
                  </Bead>
                ))}
                {done && (
                  <svg className="tick" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                )}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
