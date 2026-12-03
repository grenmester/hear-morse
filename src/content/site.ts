/** Who and what this site is. */
export const SITE = {
  name: 'hear-morse',
  author: {
    name: 'Jacky Lee',
    handle: 'grenmester',
    links: [
      ['github', 'https://github.com/grenmester'],
      ['x', 'https://x.com/grenmester'],
      ['linkedin', 'https://www.linkedin.com/in/grenmester'],
    ],
  },
  /** Prefix for every localStorage key, so sites sharing a domain don't collide. */
  storagePrefix: 'hear-morse',
} as const

/** A localStorage key for this site, e.g. storageKey('progress') → "hear-morse:progress". */
export function storageKey(name: string): string {
  return `${SITE.storagePrefix}:${name}`
}
