# hear-morse: product brief

Status: direction approved by the owner (2026-12-03). Details below marked **open** are still
the owner's call; propose options before building them.

## One line

> **Learn Morse code by ear, in five-minute lessons.**
> No account, no app, no charts to memorize.

## Why this exists

People who memorize Morse as a chart of dots and dashes ("A is dot-dash") end up counting in
their head and stall at a few words per minute. The method that works, used by radio
operators, teaches each character as a **sound**, at full speed, from the start.
hear-morse uses that proven method and makes it quick and pleasant to start, on any device,
with something learners rarely get: feedback on the rhythm of their sending.

## Who it's for

- **Primary:** the curious. Puzzle-hunt and escape-room fans, scouts, people who saw Morse in
  a film. They want to learn it, not get a radio licence, and they bounce off dense tools.
- **Secondary:** people starting toward a ham licence, who want a friendly on-ramp before
  moving to serious tools.
- **Not the target:** experienced operators, who already have the tools they like.
  That's fine.

## Teaching method

- **By ear, never by chart.** Characters are introduced by their sound ("di-dah" for A), not
  by a dot-dash picture.
- **Koch method.** Start with two characters, then add one per lesson. Nothing is locked: below
  90%, the results suggest more practice (owner decision). Characters always play at full
  character speed (around 20 wpm), so they can't be counted.
- **Farnsworth timing.** Gaps between characters (and words) are stretched so learners have
  time to think; the effective speed rises as they improve.
- **Audio-first, with an optional "show it" toggle** (owner decision). Sound is the default
  and the method; "show it" adds a flashing light and/or dot-dash bars for people learning
  on a silent phone or who can't hear the audio. It should not become a crutch by default, but
  its switch is always in view while listening. Keep anything that flashes small: at 20 wpm a
  light flashes about 8 times a second, which is a seizure risk over a large area.

Morse timing basics (standard "PARIS" timing): a dit is 1200 / wpm milliseconds, a dah is 3
dits, the gap inside a character is 1 dit, between characters 3 dits, between words 7 dits.
Farnsworth stretches only the between-character and between-word gaps.

## Modes

The first version (MVP) is marked; the rest come later.

1. **Learn** (MVP): Koch lessons. Every part can be opened at any time, and lessons can be marked
   complete by hand:
   - **meet**: hear the new character, see its rhythm as short/long beads (only here, and in
     "show it"), and a sound-based memory hook ("di-dah: a-BOUT" style).
   - **drill**: hear a character, type it. Misses come back soon. The drill opens with the
     new characters and never plays the same one twice in a row, except in lesson 1, where two
     characters taking turns would give every answer away.
   - **copy**: listen to short random groups and words, type what you hear. Finishing it
     completes the lesson.
   - **practice**: a longer copy round that keeps going after mistakes, scored at the end.
2. **Listen** (MVP): endless audio flashcards over learned / all / custom characters.
3. **Test** (MVP): a copy-by-ear test, by word count (time mode later), reporting wpm and
   accuracy. No challenge links (owner decision).
4. **Send**: key with Space or a big on-screen button. Judges each letter by the sender's own speed
   and shows their rhythm against the ideal ("your last dah was a little short").
5. **Translate**: text → Morse as audio, beads and dot-dash. Downloadable audio may come later.

Always: themes, keyboard-first controls, phone layout, feedback form, cookie-free analytics,
link preview image, page titles, sitemap.

## Settings (first pass)

Character speed (wpm), effective speed / Farnsworth spacing, tone pitch (around 600 Hz),
volume, "show it" (light / bars / off). Remembered per device.

## What success looks like

- A newcomer hears their first character within five seconds of landing, with no sign-up.
- Lessons are short enough to finish one on a phone in a queue.
- Fully usable without sight.

## Look

Letter beads on a thread, like a friendship bracelet: dits are round beads and dahs are long ones
(owner decision).

## Open questions for the owner

Built with these defaults, still open to change:

- **Character set and order.** Letters first, starting K M R S U A P T L O W I, then lessons for
  digits and punctuation (. , ?).
- **Default speeds.** Characters at 20 wpm, spaced for about 8 wpm overall.
- **Memory hooks.** Shown when a character is introduced.
- **Time mode** for the test: later.
