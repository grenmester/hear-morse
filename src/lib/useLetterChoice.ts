import { useState } from 'react'
import { loadChoice, saveChoice, type LetterChoice } from './letterSet'

/** The remembered choice of letters, shared by Listen and Test. */
export function useLetterChoice() {
  const [choice, setChoice] = useState(loadChoice)
  const change = (next: LetterChoice) => {
    saveChoice(next)
    setChoice(next)
  }
  return [choice, change] as const
}
