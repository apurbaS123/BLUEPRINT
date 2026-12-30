import { BOOK, BRAND, PACKAGES, ROOMS } from '../content'
import type { ConfirmedBooking } from './store'

export function longDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-IN', { dateStyle: 'full', timeZone: 'UTC' })
}

export function downloadBrief(brief: ConfirmedBooking) {
  const lines = [
    BRAND.name + ' | Consultation brief ' + brief.reference,
    BRAND.address + ' · ' + BRAND.phone,
    '',
    PACKAGES.find(p => p.id === brief.package)?.name,
    [brief.property, brief.postcode].join(' · '),
    brief.rooms?.join(', '),
    'Budget — ' + brief.budget,
    BOOK.formats.find(f => f.id === brief.format)?.label,
    'Preferred time — ' + brief.date + ' at ' + brief.time + ' IST',
    '',
    brief.name, brief.phone,
    brief.notes,
  ]
  for (const id of brief.savedRooms ?? []) {
    const room = ROOMS.find(r => r.id === id)
    if (room) lines.push('', room.name, location.origin + '/portfolio/' + room.project + '#' + room.id, brief.roomNotes[id])
  }
  const file = new Blob([lines.filter(line => line !== undefined).join('\n')], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'BLUEPRINT-' + brief.reference + '.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
