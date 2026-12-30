import { Link } from 'react-router'

import { BRAND, NAV, PROJECTS } from '../content'
import { StudioContact } from './StudioContact'
import { Label } from './Label'
import { Logo } from './Logo'

export function Footer() {
  const sections = [
    { title: 'Explore', links: NAV },
    { title: 'Projects', links: PROJECTS.map(p => ({ label: p.name, to: '/portfolio/' + p.slug })) },
  ]
  return (
    <footer className="on-dark bg-night text-snow">
      <div className="container-page grid grid-cols-2 gap-8 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo tone="light" />
          <p className="mt-2 text-snow-muted">{BRAND.tagline}</p>
          <StudioContact />
        </div>
        {sections.map(section => (
          <nav key={section.title} aria-label={section.title}>
            <Label tone="light">{section.title}</Label>
            <ul className="mt-4">
              {section.links.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex min-h-10 items-center text-[15px] hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-page flex justify-between border-t border-night-line py-5 text-sm text-snow-muted">
        <p>© {new Date().getFullYear()} {BRAND.name}</p>
        <a href="#main" className="hover:text-snow">Back to top ↑</a>
      </div>
      <svg aria-hidden="true" viewBox="0 0 1000 156" className="block w-full select-none text-snow/[0.08]">
        <text x="10" y="121" textLength="972" lengthAdjust="spacingAndGlyphs" fill="currentColor"
          fontSize="152" fontWeight="600" letterSpacing="-0.046em">
          {BRAND.name.toLowerCase()}
        </text>
      </svg>
    </footer>
  )
}
