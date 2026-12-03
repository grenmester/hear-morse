import { Link } from 'react-router'
import { nextLesson, nextPath, type Lesson } from '../content/course'

/** On to the next lesson, or back to the list after the last one. */
export default function NextLink({ lesson, primary }: { lesson: Lesson; primary: boolean }) {
  const next = nextLesson(lesson)
  return (
    <Link to={nextPath(lesson)} className={primary ? 'primary' : 'secondary'}>
      {next ? `next lesson: ${next.letters.join(' and ')}` : 'back to all lessons'}
    </Link>
  )
}
