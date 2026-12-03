import type { MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { SITE } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'
import SocialLinks from './SocialLinks'

/**
 * After a mouse click, drop focus from the button, so Space and Enter go back to meaning "hear it
 * again" and "continue". Keyboard clicks keep their focus.
 */
function releaseFocus(e: MouseEvent) {
  if (e.detail > 0 && e.target instanceof Element) e.target.closest('button')?.blur()
}

export default function Layout() {
  usePageMeta()
  const { pathname } = useLocation()
  return (
    <div className="site" onClick={releaseFocus}>
      <a className="skip-link" href="#main">
        skip to content
      </a>
      <header className="site-header">
        <Link to="/">{SITE.name}</Link>
        <nav aria-label="site">
          <NavLink to="/" end>
            lessons
          </NavLink>
          <NavLink to="/listen">listen</NavLink>
          <NavLink to="/send">send</NavLink>
          <NavLink to="/test">test</NavLink>
          <NavLink to="/translate">translate</NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          made by {SITE.author.name} ({SITE.author.handle})
        </p>
        <SocialLinks />
        <p>
          <Link to={`/feedback?from=${encodeURIComponent(pathname)}`}>send feedback</Link>
          <a href={SITE.repo}>source</a>
        </p>
      </footer>
    </div>
  )
}
