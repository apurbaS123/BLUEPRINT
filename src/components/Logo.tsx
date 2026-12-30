import { Link } from 'react-router'

import { BRAND } from '../content'
import { cx } from '../lib/cx'

export function Logo({ tone = 'dark', className, onClick }: { tone?: 'dark' | 'light'; className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${BRAND.name}, home`}
      className={cx('inline-flex min-h-10 items-center text-[19px] font-semibold tracking-[-0.04em] whitespace-nowrap', tone === 'light' ? 'on-dark text-snow' : 'text-ink', className)}
    >
      <svg viewBox="0 0 40 40" className="mr-2 size-7" aria-hidden>
        <path fill="none" stroke="currentColor" strokeWidth="2.6" d="M4 36V4h19a8 8 0 0 1 0 16H14m9 0h4a8 8 0 0 1 0 16H14V12" />
      </svg>
      BLUEPRINT<span className="ml-1.5 font-normal tracking-[-0.045em]">studio</span>
    </Link>
  )
}
