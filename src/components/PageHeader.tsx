import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Label } from './Label'

export function PageHeader({ label, title, intro, children, className }: { label: string; title: string; intro?: string; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('container-page pt-28 pb-10 md:pt-36 md:pb-14', className)}>
      <Label>{label}</Label>
      <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display animate-rise text-[clamp(3rem,7.4vw,7rem)] text-balance lg:col-span-8">{title}</h1>
        {intro && <p className="max-w-md text-[17px] leading-snug text-ink-2 text-pretty lg:col-span-4 lg:pb-3">{intro}</p>}
      </div>
      {children}
    </header>
  )
}
