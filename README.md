# hear-morse

**Learn Morse code by ear, in five-minute lessons.** Free, no sign-up, no charts to memorize.

**Try it: [hear-morse.vercel.app](https://hear-morse.vercel.app)**

[![learn morse code by ear, above letter beads spelling MORSE on a thread](public/og.png)](https://hear-morse.vercel.app)

## What you can do

- **Lessons**: 25 short lessons, one new letter at a time. Meet the letter's sound, drill it, copy
  short words, then practice. Open any part in any order.
- **Listen**: endless flashcards for the ear. Misses come back soon.
- **Test**: copy words as fast as you can, and get your speed and accuracy.

Can't use sound? Turn on "show it" to see each rhythm as short and long beads while it plays.
Everything works with a keyboard, a mouse or a phone, and your progress stays in your browser.

## How it teaches

People who memorize Morse as a chart of dots and dashes end up counting, and get stuck at a few
words a minute. hear-morse uses two proven ideas instead:

- **Koch method**: learn each letter as a sound, at full speed from the start, one at a time.
- **Farnsworth timing**: stretch the gaps between letters, not the letters, to leave time to think.

## Run it locally

A static React app (React, TypeScript, Vite) with one small Vercel Function for the feedback form.
It uses [pnpm](https://pnpm.io/).

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm test       # unit, component and accessibility tests
pnpm build      # type check and production build
```

The letters, lesson order, memory hooks and words are in `src/content/`. The feedback form needs a
`FEEDBACK_GITHUB_TOKEN` environment variable on Vercel (see `api/feedback.ts`).
