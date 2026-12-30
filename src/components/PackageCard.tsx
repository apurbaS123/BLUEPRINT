import { Check } from 'lucide-react'

import type { Package } from '../content'
import { cx } from '../lib/cx'
import { ButtonLink } from './Button'
import { Photo } from './Photo'

export function PackageCard({ pkg, featured, className, compact }: { pkg: Package; featured?: boolean; className?: string; compact?: boolean }) {
  return (
    <article className={cx('flex flex-col rounded-[var(--radius-md)] p-5 md:p-6', featured ? 'on-dark bg-night text-snow' : 'bg-card shadow-[var(--shadow-inset)]', className)}>
      <div className="flex items-start justify-between gap-4">
        <span className={cx('label-sm tabular-nums', featured ? 'text-snow-muted' : 'text-muted')}>{pkg.number}</span>
      </div>
      <h3 className="mt-6 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none font-medium tracking-[-0.045em]">{pkg.name}</h3>
      <p className={cx('mt-3 text-[15px] leading-snug text-pretty', featured ? 'text-snow-muted' : 'text-ink-2')}>{pkg.summary}</p>
      {!compact && <Photo name={pkg.image} sizes="(min-width: 1024px) 33vw, 100vw" className="mt-6 aspect-[16/10] rounded-[var(--radius-sm)]" />}
      <p className="mt-6 font-medium">Price on request</p>
      {!compact && (
        <ul className={cx('mt-6 flex flex-col gap-2 border-t pt-5 text-[15px]', featured ? 'border-night-line' : 'border-line')}>
          {pkg.includes.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check className={cx('mt-0.5 size-4 shrink-0', featured ? 'text-snow' : 'text-olive')} strokeWidth={2} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-8">
        <ButtonLink to={`/book?package=${pkg.id}`} variant={featured ? 'light' : 'solid'} className="w-full" icon>
          Plan a consultation<span className="sr-only">: {pkg.name}</span>
        </ButtonLink>
      </div>
    </article>
  )
}
