# hear-morse

**Learn Morse code by ear, in five-minute lessons.** Free, no sign-up, no charts to memorize.

**Try it: [hear-morse.vercel.app](https://hear-morse.vercel.app)**

[![learn morse code by ear, above letter beads spelling MORSE on a thread](public/og.png)](https://hear-morse.vercel.app)

## What you can do

- **Lessons**: 25 short lessons, one new letter at a time, then 6 more for numbers and punctuation.
  Meet the letter's sound, drill it, copy short words, then practice. Open any part in any order.
- **Listen**: endless flashcards for the ear. Misses come back soon.
- **Send**: tap out letters and words, and see your rhythm next to the ideal one. It adjusts to your
  speed.
- **Test**: copy words as fast as you can, and get your speed and accuracy.
- **Translate**: type a message to hear it, see it as beads, and copy the dots and dashes.

Can't use sound? Turn on "show it" to see each rhythm as short and long beads while it plays.
Everything works with a keyboard, a mouse or a phone, and your progress stays in your browser.

## How it teaches

People who memorize Morse as a chart of dots and dashes end up counting, and get stuck at a few
words a minute. hear-morse uses two proven ideas instead:

- **Koch method**: learn each letter as a sound, at full speed from the start, one at a time.
- **Farnsworth timing**: stretch the gaps between letters, not the letters, to leave time to think.

## Other places to learn

There's a generous community around Morse code, and many people use a few of these together.
hear-morse is meant as a gentle start: short lessons and nothing to set up. When you want
more, or something different, try these:

| If you'd like to... | Try | What you'll find there |
| --- | --- | --- |
| do more **sending** | [Morse Code Generator's keyer](https://morsecodegenerator.com/keyer/) | Tap a key and it decodes you live and scores your timing. Also has a daily challenge and printable worksheets. |
| learn to listen **and** send | [learnmorse.app](https://learnmorse.app/) | Hear letters, send them back, then copy words. Has leaderboards. |
| get ready for **ham radio** | [Morsey](https://morsey.net/learn/) | A 40-lesson course with callsigns, a paddle keyer and practice contacts. Open source. |
| **talk to other learners** | [RESONIK CW Trainer](https://cw.mikroutik.com/) | Live contacts on a simulated radio band, and a way for teachers to bring a class together. |
| go **deep**, over months | [LCWO](https://lcwo.net/) | A full course, speed practice with words and callsigns, MP3 files and a forum. |
| learn with **a teacher** | [Long Island CW Club](https://longislandcwclub.org/) | Live online classes from beginner to advanced, with members around the world. |
| teach **a class or Scout group** | [SimpleMorse](https://simplemorse.com/learn-morse-code) | Lessons, printable worksheets and a page for numbers. |
| **play** | [Translate Morse Code's games](https://translatemorsecode.com/games/) or [MorseMallow](https://morsemallow.com/challenge) | Word puzzles, an escape room and falling letters, or a quick daily challenge. |
| **translate** a message | [MorseKit](https://morsekit.app/learn-morse-code/) | A translator and decoder, with sound and light, next to a letter trainer. |

Several of these teach with the same Koch method, so what you learn here carries over. Is a favorite
missing? [Send a note](https://hear-morse.vercel.app/feedback).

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

## License

[MIT](LICENSE). Third-party fonts and icons are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
