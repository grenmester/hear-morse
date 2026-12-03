/** Who and what this site is. */
export const SITE = {
  name: 'hear-morse',
  url: 'https://hear-morse.vercel.app',
  repo: 'https://github.com/grenmester/hear-morse',
  author: {
    name: 'Jacky Lee',
    handle: 'grenmester',
    github: 'https://github.com/grenmester',
    x: 'https://x.com/grenmester',
    linkedin: 'https://www.linkedin.com/in/grenmester',
  },
  /** Prefix for every localStorage key, so sites sharing a domain don't collide. */
  storagePrefix: 'hear-morse',
} as const

/** A localStorage key for this site, e.g. storageKey('progress') → "hear-morse:progress". */
export function storageKey(name: string): string {
  return `${SITE.storagePrefix}:${name}`
}
