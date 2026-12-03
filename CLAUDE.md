# CLAUDE.md

Guidance for Claude (and other contributors) working in this repo.

## Project

**hear-morse**: a free, minimal website that teaches Morse code **by ear**, in five-minute
lessons, then lets you challenge friends. Public repo, portfolio piece, deployed to Vercel
at `hear-morse.vercel.app`.

Start with `docs/BRIEF.md`: what we're building, for whom, and why (owner-approved
direction).

## Stack

- **pnpm** is the package manager (`pnpm install`, `pnpm dev`, `pnpm test`, `pnpm build`,
  `pnpm lint`). Don't use npm or add a `package-lock.json`.
- React + TypeScript + Vite, React Router, Vitest + Testing Library, oxlint. Static SPA on
  Vercel, plus Vercel Functions in `api/` only where needed (feedback form).
- Audio is generated with the Web Audio API (no audio files).
- `localStorage` only through a guarded helper (reads and writes never throw); the site must
  work with storage blocked.

## How the owner likes to work

- Build without waiting for plan approval, unless the owner asks to review a plan. When the
  owner is away, keep going and report at the end.
- For genuinely tricky or taste-heavy choices (an algorithm's behaviour, a visual design,
  naming), propose options with a recommendation **before** building them.
- Test-driven: write the failing test, watch it fail, then implement. Check visual changes in
  a real browser (desktop and ~375px phone width) before calling them done.
- Ask before pushing, deleting, or anything outward-facing, unless told otherwise.
- Use plain words in user-facing copy; the site's own UI copy is lowercase and minimal.

## Accessibility

Audio-first is the core method, so the site must work for blind and low-vision users:
labelled controls, keyboard-only use, visible focus, WCAG AA contrast in every theme,
`prefers-reduced-motion`, and an automated axe check of each page in the test suite. The
"show it" option (flashing light / dot-dash bars) is what keeps it usable with sound off.

## Content

Everything specific to Morse (character set and timings, lesson order, word lists, wording)
lives in data files (e.g. `src/content/`), not in components, so the owner can tune it.

## Feedback

The site has a feedback form: `api/feedback.ts` files each submission as an
issue in the owner's private `grenmester/feedback` repo, labelled `project:hear-morse` and
`type:<bug|feature|other>`. The label `project:hear-morse` must be created in that repo, and
the Vercel project needs a `FEEDBACK_GITHUB_TOKEN` (the owner sets this up).

## Commits

- Follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`
  with `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `build` or `ci`. Lowercase,
  imperative summary, no period.
- **One topic per commit.** Each commit should do just one thing (e.g. "add the audio
  engine", "add send mode"). If work in a round blurs topics, regroup the unpushed history
  by topic before pushing; rewriting unpushed history is fine.
- Keep history linear: rebase feature branches onto `main` and fast-forward
  (`git merge --ff-only`). No merge commits.
- Run tests, lint and the type check before committing code.
- The repo is public: never commit secrets, `.env` files, or personal data.
