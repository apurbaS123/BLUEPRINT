import { Check, Minus } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { Label } from '../components/Label'
import { PackageCard } from '../components/PackageCard'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { COMPARE, PACKAGES, SERVICES_PAGE } from '../content'

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto size-4 text-olive" strokeWidth={2.25} aria-label="Included" />
  if (v === false) return <Minus className="mx-auto size-4 text-line-strong" strokeWidth={2} aria-label="Not included" />
  return <span className="text-[14px] text-ink-2">{v}</span>
}

function Compare() {
  return (
    <section aria-labelledby="compare-title" className="container-page pb-24">
      <div className="border-t border-ink pt-5">
        <Label number="02">{COMPARE.title}</Label>
      </div>
      <h2 id="compare-title" className="sr-only">
        {COMPARE.title}
      </h2>
      <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Package comparison table">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="w-[34%] py-3 text-[13px] font-medium text-muted">
                Included
              </th>
              {PACKAGES.map((p) => (
                <th key={p.id} scope="col" className="py-3 text-center text-[15px] font-medium tracking-[-0.02em]">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE.rows.map((row) => (
              <tr key={row.label} className="border-b border-line">
                <th scope="row" className="py-3.5 text-[15px] font-normal">
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="py-3.5 text-center">
                    <Cell v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <>
      <PageHeader label={SERVICES_PAGE.label} title={SERVICES_PAGE.title} intro={SERVICES_PAGE.intro} />
      <section aria-label="Packages" className="container-page pb-24">
        <div className="border-t border-ink pt-5">
          <Label number="01">Design services</Label>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <PackageCard pkg={p} featured={p.id === 'room'} className="h-full" />
            </Reveal>
          ))}
        </div>
      </section>
      <Compare />

      <section aria-labelledby="faq-title" className="container-page grid gap-10 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <Label number="03">{SERVICES_PAGE.faqTitle}</Label>
          <h2 id="faq-title" className="font-display mt-5 text-[clamp(2.5rem,4.6vw,4.5rem)]">
            {SERVICES_PAGE.faqTitle}
          </h2>
        </div>
        <Accordion items={SERVICES_PAGE.faq} className="md:col-span-7 md:col-start-6" />
      </section>
    </>
  )
}
