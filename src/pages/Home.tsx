import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { ArrowLink, ButtonLink } from '../components/Button'
import { Label } from '../components/Label'
import { PackageCard } from '../components/PackageCard'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { BRAND, PACKAGES, PROJECTS } from '../content'

function Hero() {
  return (
    <section aria-label="Bhangagarh Homestay" className="on-dark relative isolate flex min-h-[max(34rem,91svh)] flex-col justify-end overflow-hidden bg-night text-snow">
      <Photo name="stay-reception" eager sizes="max(182svh, 100vw)" className="absolute inset-0 -z-20" imgClassName="object-[36%_center] md:object-center" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_10_7/0.55),transparent_25%,transparent_55%,rgb(12_10_7/0.75))]" />
      <div className="container-page flex flex-col-reverse items-start gap-6 pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-9">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em]">{BRAND.tagline}</p>
          <h1 className="mt-3 text-[11.8vw] leading-[0.95] font-medium tracking-[-0.065em] lg:text-[min(9vw,9rem)]">
            BLUEPRINT <span className="font-serif font-normal italic tracking-[-0.05em]">studio</span>
          </h1>
        </div>
        <ButtonLink to="/portfolio" variant="light" icon className="lg:mb-[0.8vw]">Explore portfolio</ButtonLink>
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
