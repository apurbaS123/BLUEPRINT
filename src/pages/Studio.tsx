import { ArrowLink, ButtonLink } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { StudioContact } from '../components/StudioContact'
import { Photo } from '../components/Photo'
import { PROJECTS } from '../portfolio'

export function Studio() {
  return (
    <>
      <PageHeader label="The studio" title="BLUEPRINT studio"
        intro="We design interiors for homes and homestays. Our plans and 3D views help you see how a room will work before you commit to the finishes.">
        <StudioContact />
      </PageHeader>
      <Photo name="mirza-partition" className="aspect-[4/3] md:aspect-[21/9]" eager />
      <section className="container-page grid gap-10 py-20 md:grid-cols-12">
        <h2 className="font-display text-5xl md:col-span-4">Design notes</h2>
        <div className="md:col-span-7 md:col-start-6">
          {PROJECTS.slice(0, 2).map(project => (
            <article key={project.slug} className="mb-10 border-t border-line-strong pt-5">
              <h3 className="text-2xl font-medium">{project.name}</h3>
              <p className="mt-3 max-w-xl text-lg text-ink-2">{project.summary}</p>
              <ArrowLink to={'/portfolio/' + project.slug} className="mt-4">See the project</ArrowLink>
            </article>
          ))}
          <ButtonLink to="/process" icon>Explore the process</ButtonLink>
        </div>
      </section>
    </>
  )
}
