import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Label({ children, number, className, tone = 'dark' }: { children: ReactNode; number?: string; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={cx('flex items-center gap-3 text-[11px] font-semibold tracking-[0.15em] uppercase', tone === 'light' ? 'text-snow-muted' : 'text-ink-2', className)}>
      {number && <span className="tabular-nums text-muted">{number}</span>}
      {children}
    </p>
  )
}
