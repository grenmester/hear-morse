import type { MouseEvent } from 'react'
import { Link, Outlet } from 'react-router'
import { SITE } from '../content/site'

/**
 * After a mouse click, drop focus from the button, so Space and Enter go back to meaning "hear it
 * again" and "continue". Keyboard clicks keep their focus.
 */
function releaseFocus(e: MouseEvent) {
  if (e.detail > 0 && e.target instanceof Element) e.target.closest('button')?.blur()
}

export default function Layout() {
  return (
    <div className="site" onClick={releaseFocus}>
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <header className="site-header">
        <Link to="/">{SITE.name}</Link>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          made by {SITE.author.name} ({SITE.author.handle})
        </p>
        <ul>
          {SITE.author.links.map(([name, href]) => (
            <li key={name}>
              <a href={href}>{name}</a>
            </li>
          ))}
        </ul>
        {/* Placeholders until the feedback form and the public repo exist. */}
        <p>feedback and source code: coming soon</p>
      </footer>
    </div>
  )
}
