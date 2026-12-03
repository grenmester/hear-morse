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
          const beads = lesson.letters.map((l) => (
            <Bead key={l} look={!lesson.ready ? 'dim' : done ? 'gold' : undefined}>
              {l}
            </Bead>
          ))
          return (
            <li key={lesson.id} className={lesson.letters.length > 1 ? 'pair' : undefined}>
              {lesson.ready ? (
                <Link
                  to={`/learn/${lesson.id}`}
                  aria-label={`${lessonName(lesson)}${done ? ', completed' : ''}`}
                  aria-current={lesson.id === current ? 'page' : undefined}
                >
                  {beads}
                  {done && (
                    <svg className="tick" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" />
                    </svg>
                  )}
                </Link>
              ) : (
                <>
                  <span className="sr-only">{lessonName(lesson)}, coming soon</span>
                  <span aria-hidden="true">{beads}</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
