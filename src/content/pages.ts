import { COURSE, lessonTopic } from './course'
import { SITE } from './site'

/**
 * Each page's title and description, for browser tabs, search results and link previews. These
 * use the words people search for, which can differ from the wording on the pages themselves.
 */
export interface PageMeta {
  path: string
  title: string
  description: string
}

const page = (path: string, name: string, description: string): PageMeta => ({ path, title: `${name} · ${SITE.name}`, description })

const HOME = page('/', 'Learn Morse code by ear', 'Learn Morse code by ear in five-minute lessons, one letter at a time. Free, no sign-up, no charts to memorize.')

const MODES = [
  HOME,
  page('/listen', 'Morse code listening practice', 'Endless Morse code flashcards for your ear. Hear a letter, type it, and the ones you miss come back soon.'),
  page('/send', 'Practice sending Morse code', 'Tap out Morse code with your space bar or phone, and see how your rhythm compares with the ideal one.'),
  page('/test', 'Morse code speed test', 'Copy words by ear as fast as you can, then see your Morse code speed and accuracy.'),
  page('/translate', 'Morse code translator with sound', 'Type a message to hear it in Morse code, see its rhythm, and copy the dots and dashes.'),
]

const LESSONS = COURSE.map((lesson) => {
  const topic = lessonTopic(lesson)
  return page(
    `/learn/${lesson.id}`,
    `Learn ${topic} in Morse code`,
    `Lesson ${lesson.id}: hear ${topic} in Morse code, pick up a memory trick, then practice by ear with a quick drill.`,
  )
})

const FEEDBACK = page('/feedback', 'Feedback', `Report a bug or suggest a feature for ${SITE.name}.`)

const BY_PATH = new Map([...MODES, ...LESSONS, FEEDBACK].map((m) => [m.path, m]))

/** Pages search engines should list; the sitemap matches this. */
export const PAGES = [...MODES, ...LESSONS].map((m) => m.path)

/** Every address that gets its own HTML file in the build. */
export const ROUTES = [...BY_PATH.keys()]

export function pageMeta(pathname: string): PageMeta {
  return BY_PATH.get(pathname) ?? HOME
}
