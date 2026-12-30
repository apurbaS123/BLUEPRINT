import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { ArrowLink, ButtonLink, IconButton } from '../components/Button'
import { Label } from '../components/Label'
import { PackageCard } from '../components/PackageCard'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { BRAND, PACKAGES, PROJECTS } from '../content'

function Hero() {
  const [index, setIndex] = useState(0)
  const project = PROJECTS[index]
  return (
    <section aria-label="Featured interiors" className="on-dark relative isolate flex min-h-[max(34rem,91svh)] flex-col justify-end overflow-hidden bg-night text-snow">
      <Photo name={project.cover} eager sizes="(orientation: portrait) 170svh, 100vw" className="absolute inset-0 -z-20" imgClassName={project.slug === 'mirza' ? 'animate-drift object-[32%_center] md:object-center' : 'animate-drift'} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_14_8/0.55),transparent_26%,transparent_32%,rgb(12_14_8/0.38)_58%,rgb(12_14_8/0.8))]" />
      <div className="container-page pb-7 md:pb-10">
        <p className="text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em]">{BRAND.tagline}</p>
        <h1 className="mt-4 text-[11.8vw] md:text-[clamp(2.2rem,10vw,10rem)] leading-[1] font-medium tracking-[-0.065em]">
          BLUEPRINT <span className="font-serif font-normal italic tracking-[-0.05em]">studio</span>
        </h1>
        <ButtonLink to="/portfolio" variant="light" icon className="mt-7">Explore portfolio</ButtonLink>
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-snow/40 pt-5 md:mt-16">
          <div className="flex items-center gap-5" aria-live="polite">
            <span className="hidden text-sm tabular-nums sm:block">0{index + 1} / 0{PROJECTS.length}</span>
            <ArrowLink tone="light" to={`/portfolio/${project.slug}`}>{project.name}</ArrowLink>
          </div>
          <div className="flex gap-2">
            <IconButton tone="light" aria-label="Previous project" onClick={() => setIndex((index + PROJECTS.length - 1) % PROJECTS.length)}><ArrowLeft size={18} /></IconButton>
            <IconButton tone="light" aria-label="Next project" onClick={() => setIndex((index + 1) % PROJECTS.length)}><ArrowRight size={18} /></IconButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <section className="container-page py-20 md:py-28" aria-labelledby="work-heading">
        <div className="grid gap-6 md:grid-cols-12">
          <Label number="01" className="md:col-span-3">Selected work</Label>
          <div className="md:col-span-8">
            <h2 id="work-heading" className="font-statement max-w-[24ch] text-[clamp(2rem,4vw,4rem)] text-pretty">
              A seat by the window. A shelf between rooms. Small decisions shape how a home feels.
            </h2>
            <ArrowLink className="mt-5" to="/studio">About the studio</ArrowLink>
          </div>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <Link to={`/portfolio/${project.slug}`} className="group block">
                <Photo name={project.rooms.at(-1)!.views.at(-1)!} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[3/2]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <div className="mt-4 flex items-center justify-between">
                  <h3 className="text-[clamp(1.35rem,2vw,2rem)] font-medium tracking-tight">{project.name}</h3>
                  <ArrowRight className="-rotate-45" aria-hidden />
                </div>
                <p className="mt-1 text-sm text-muted">{project.context} · {project.viewCount} views</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <ArrowLink to="/portfolio" className="mt-8">Browse by room</ArrowLink>
      </section>
      <section aria-labelledby="services-title" className="container-page pb-24">
        <div className="grid gap-6 border-t border-ink pt-6 md:grid-cols-12">
          <Label number="02" className="md:col-span-3">Services</Label>
          <h2 id="services-title" className="font-display text-[clamp(2.5rem,5vw,5rem)] md:col-span-9">Working with us</h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map(pkg => <PackageCard key={pkg.id} pkg={pkg} featured={pkg.id === 'room'} compact />)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-8">
          <ArrowLink to="/services">Compare services</ArrowLink>
          <ArrowLink to="/process">Our design process</ArrowLink>
        </div>
      </section>
    </>
  )
}
