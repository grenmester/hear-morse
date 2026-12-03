import type { ReactNode } from 'react'

/** A letter bead. `look` is gold (right or done) or dim (missed or not ready). */
export default function Bead({ children, look }: { children?: ReactNode; look?: 'gold' | 'dim' }) {
  return <span className={look ? `bead ${look}` : 'bead'}>{children}</span>
}
