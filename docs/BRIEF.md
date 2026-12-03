# hear-morse: product brief

Status: direction approved by the owner (2026-12-03). Details below marked **open** are still
the owner's call; propose options before building them.

## One line

> **Learn Morse code by ear, in five-minute lessons, then challenge your friends.**
> No account, no app, no charts to memorize.

## Why this exists

People who memorize Morse as a chart of dots and dashes ("A is dot-dash") end up counting in
their head and stall at a few words per minute. The method that works, used by radio
operators, teaches each character as a **sound**, at full speed, from the start.
hear-morse uses that proven method and makes it quick and pleasant to start, on any device,
with two things learners rarely get: feedback on the rhythm of their sending, and
challenges they can send to friends.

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
- **Koch method.** Start with two characters, add one when accuracy over recent answers hits
  90%. Characters always play at full character speed (around 20 wpm), so they can't be
  counted.
- **Farnsworth timing.** Gaps between characters (and words) are stretched so learners have
  time to think; the effective speed rises as they improve.
- **Audio-first, with an optional "show it" toggle** (owner decision). Sound is the default
  and the method; "show it" adds a flashing light and/or dot-dash bars for people learning
  on a silent phone or who can't hear the audio. It should not become a crutch by default.

Morse timing basics (standard "PARIS" timing): a dit is 1200 / wpm milliseconds, a dah is 3
dits, the gap inside a character is 1 dit, between characters 3 dits, between words 7 dits.
Farnsworth stretches only the between-character and between-word gaps.

## Modes

The first version (MVP) is marked; the rest come later.

1. **Learn** (MVP): Koch lessons, each with:
   - **meet**: hear the new character, see its rhythm as short/long bars (only here, and in
     "show it"), and a sound-based memory hook ("di-dah: a-BOUT" style).
   - **drill**: hear a character, type it. Misses come back soon. The drill opens with the
     new characters and never plays the same one twice in a row.
   - **copy**: listen to short random groups and words, type what you hear.
   - results: score and "next character unlocked at 90%".
2. **Listen** (MVP): endless audio flashcards over learned / all / custom characters.
3. **Test** (MVP): a copy-by-ear test, by word count (time mode later), reporting wpm and
   accuracy, with **challenge links** (a seeded test the friend replays exactly, with your
   score to beat) and a shareable result card.
4. **Send** (later, headline feature): key with Space or a big on-screen button; decode live;
   show your rhythm against the ideal ("your dah was short"), adapting to the sender's speed.
5. **Convert** (later): text → Morse as audio (downloadable), flashing light and dot-dash.

Always: themes, keyboard-first controls, phone layout, feedback form, cookie-free analytics,
link preview image, page titles, sitemap.

## Settings (first pass)

Character speed (wpm), effective speed / Farnsworth spacing, tone pitch (around 600 Hz),
volume, "show it" (light / bars / off). Remembered per device.

## What success looks like

- A newcomer hears their first character within five seconds of landing, with no sign-up.
- Lessons are short enough to finish one on a phone in a queue.
- Someone shares a challenge link and a friend plays it.
- Fully usable without sight.

## Open questions for the owner

- **Character set and order.** Koch orders differ between trainers (e.g. one common order
  starts K M R S U A P T L O W I). Letters only first, or letters + digits + common
  punctuation from the start?
- **Default speeds.** Character speed (18? 20? 25 wpm?) and starting effective speed.
- **Memory hooks.** Keep sound-based hooks, or none at all (some Koch purists avoid them)?
- **Time mode** for the test in the MVP, or later?
- **Look.** Plain minimal style with color themes, or its own identity (e.g. a
  radio/telegraph accent)?
