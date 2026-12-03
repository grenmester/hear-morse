import { useEffect, useRef, type MouseEvent } from 'react'
import LessonList from './LessonList'

interface Props {
  completed: number[]
  current: number
  onClose: () => void
}

/** Every lesson on one long string, over the side of the page. */
export default function LessonSidebar({ completed, current, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
    // Start at the current lesson, scrolled into view.
    dialog.current?.querySelector<HTMLElement>('[aria-current]')?.focus()
  }, [])

  // Close on a click outside the panel, or on any lesson (including the one already open).
  const onClick = (e: MouseEvent) => {
    if (e.target === dialog.current || (e.target as Element).closest('a')) onClose()
  }

  return (
    <dialog ref={dialog} className="sidebar" aria-label="all lessons" onClose={onClose} onClick={onClick}>
      <div>
        <button type="button" className="text-button" onClick={onClose}>
          close
        </button>
        <LessonList completed={completed} current={current} />
      </div>
    </dialog>
  )
}
