import { Heart, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { useSaved } from '../lib/store'
import { Logo } from './Logo'
import { MenuDrawer } from './MenuDrawer'

export function Header({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { ids } = useSaved()
  const light = tone === 'light' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={cx('fixed inset-x-0 top-0 z-40 transition-colors', light ? 'on-dark text-snow' : 'border-b border-line bg-paper/95 backdrop-blur-md')}>
        <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-20">
          <Logo tone={light ? 'light' : 'dark'} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7">
              {NAV.map(item => (
                <li key={item.to}>
                  <NavLink to={item.to} className="py-3 text-sm font-medium underline-offset-4 hover:underline aria-[current=page]:underline">{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/saved" className="flex min-h-11 items-center gap-1 p-2 text-sm" aria-label={`Ideas board, ${ids.length} saved`}>
              <Heart size={19} strokeWidth={1.6} className={ids.length ? 'fill-current' : ''} />{ids.length || null}
            </Link>
            <Link to="/book" className="hidden rounded-full border border-current px-5 py-2.5 text-sm font-medium hover:opacity-75 sm:block">Plan a consultation</Link>
            <button type="button" onClick={() => setOpen(true)} className="grid size-11 place-items-center lg:hidden" aria-label="Menu" aria-haspopup="dialog">
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      <MenuDrawer open={open} onClose={() => setOpen(false)} savedCount={ids.length} />
    </>
  )
}
