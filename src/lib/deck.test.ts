import { expect, test } from 'vitest'
import type { Letter } from '../content/morse'
import { answerCard, createDeck, currentCard, type Deck } from './deck'
import { seededRng } from './rng'

const ABCD: Letter[] = ['A', 'B', 'C', 'D']
const right = (deck: Deck) => answerCard(deck, currentCard(deck))
const wrong = (deck: Deck) => answerCard(answerCard(deck, '?'), currentCard(deck))

test('never plays the same letter twice in a row', () => {
  let deck = createDeck(ABCD, seededRng(1))
  for (let i = 0; i < 200; i++) {
    const card = currentCard(deck)
    deck = i % 3 ? right(deck) : wrong(deck)
    expect(currentCard(deck)).not.toBe(card)
  }
})

test('with only two letters, the next one cannot be guessed from the last', () => {
  let deck = createDeck(['K', 'M'], seededRng(1))
  let repeats = 0
  for (let i = 0; i < 400; i++) {
    const card = currentCard(deck)
    deck = right(deck)
    if (currentCard(deck) === card) repeats++
  }
  expect(repeats).toBeGreaterThan(140)
  expect(repeats).toBeLessThan(260)
})

test('a missed letter comes back within 4', () => {
  let deck = createDeck(ABCD, seededRng(2))
  const missed = currentCard(deck)
  deck = wrong(deck)
  const next: Letter[] = []
  for (let i = 0; i < 4; i++) {
    next.push(currentCard(deck))
    deck = right(deck)
  }
  expect(next).toContain(missed)
})

test('a miss counts once, ends the streak and waits for the right letter', () => {
  let deck = right(right(createDeck(ABCD, seededRng(3))))
  const card = currentCard(deck)
  deck = answerCard(answerCard(deck, '?'), '?')
  expect(currentCard(deck)).toBe(card)
  expect(deck.missed).toBe(true)
  deck = answerCard(deck, card.toLowerCase())
  expect(deck.missed).toBe(false)
  expect(deck.stats).toEqual({ answered: 3, right: 2, streak: 0, best: 2 })
})

test('every move to another card is a new turn, even for the same letter', () => {
  let deck = createDeck(['K', 'M'], seededRng(1))
  for (let i = 0; i < 20; i++) {
    const { turn } = deck
    deck = i % 2 ? right(deck) : wrong(deck)
    expect(deck.turn).toBe(turn + 1)
  }
})
