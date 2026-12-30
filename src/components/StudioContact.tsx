import { MapPin, Phone } from 'lucide-react'

import { BRAND } from '../content'

export function StudioContact() {
  return (
    <address className="mt-5 flex flex-col items-start gap-1 text-[15px] not-italic">
      <a className="flex min-h-10 items-center gap-2 hover:underline"
        href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(BRAND.address)}
        target="_blank" rel="noreferrer">
        <MapPin size={17} className="shrink-0" aria-hidden />{BRAND.address}
      </a>
      <a className="flex min-h-10 items-center gap-2 text-lg font-medium hover:underline" href={'tel:+91' + BRAND.phone}>
        <Phone size={17} aria-hidden />{BRAND.phone}
      </a>
    </address>
  )
}
