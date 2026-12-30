import { CalendarCheck, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Checkbox, ChoiceChips, SelectField, TextArea, TextField } from '../components/Field'
import { Label } from '../components/Label'
import { Modal } from '../components/Modal'
import { Photo } from '../components/Photo'
import { StudioContact } from '../components/StudioContact'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { BOOK, PACKAGES, ROOM_TYPES } from '../content'
import { cx } from '../lib/cx'
import { downloadBrief, longDate } from '../lib/format'
import { useBooking, useBookingDraft, useSaved, type ConfirmedBooking } from '../lib/store'
import { addDays, todayIso, validateBooking, validateBookingStep, type BookingInput, type FieldErrors } from '../shared/validation'

const STEP_FIELDS: (keyof BookingInput)[][] = [
  ['package', 'format'],
  ['rooms', 'property', 'budget', 'postcode'],
  ['date', 'time'],
  ['name', 'phone', 'notes', 'savedRooms'],
]

function Summary({ draft }: { draft: BookingInput }) {
  const pkg = PACKAGES.find((p) => p.id === draft.package)
  const rows = [
    { label: 'Service', value: pkg?.name },
    { label: 'Where', value: BOOK.formats.find((f) => f.id === draft.format)?.label },
    { label: 'Rooms', value: draft.rooms?.length ? draft.rooms.join(', ') : undefined },
    { label: 'Property', value: [draft.property, draft.postcode?.toUpperCase()].filter(Boolean).join(', ') || undefined },
    { label: 'Budget', value: draft.budget },
    { label: 'Preferred time', value: draft.date ? `${longDate(draft.date)}${draft.time ? ` at ${draft.time}` : ''}` : undefined },
  ]
  return (
    <aside aria-label="Your project brief" className="rounded-[var(--radius-md)] bg-card p-5 shadow-[var(--shadow-inset)]">
      {pkg ? <Photo name={pkg.image} alt="" className="aspect-[16/10] rounded-[var(--radius-sm)]" /> : <div className="aspect-[16/10] rounded-[var(--radius-sm)] bg-paper-2" />}
      <dl className="mt-5 flex flex-col">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-4 border-b border-line py-2.5 text-[14px] last:border-0">
            <dt className="text-muted">{r.label}</dt>
            <dd className={cx('text-right font-medium', !r.value && 'font-normal text-muted')}>{r.value ?? 'Not chosen'}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 font-medium">Price on request</p>
    </aside>
  )
}

function DayPicker({ value, onChange, error }: { value?: string; onChange: (iso: string) => void; error?: string }) {
  const today = todayIso()
  const days = useMemo(() => Array.from({ length: 21 }, (_, i) => addDays(today, i + 1)), [today])
  return (
    <fieldset aria-describedby={error ? 'day-msg' : undefined}>
      <legend className="mb-3 text-[14px] font-medium text-ink-2">Day</legend>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {days.map((iso) => {
          const d = new Date(iso + 'T12:00:00Z')
          const selected = value === iso
          return (
            <button
              key={iso}
              type="button"
              aria-pressed={selected}
              aria-label={longDate(iso)}
              onClick={() => onChange(iso)}
              className={cx(
                'flex min-h-16 flex-col items-center justify-center rounded-[var(--radius-sm)] border text-center transition-colors duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-line-strong',
                selected ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-card hover:border-ink',
              )}
            >
              <span className={cx('text-[12px]', selected ? 'text-paper/75' : 'text-muted')}>{d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', timeZone: 'UTC' })}</span>
              <span className="text-[20px] leading-tight font-medium tracking-[-0.03em] tabular-nums">{d.getUTCDate()}</span>
            </button>
          )
        })}
      </div>
      {error && (
        <p id="day-msg" className="mt-1 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function Existing({ booking, onCancel, onNew }: { booking: ConfirmedBooking; onCancel: () => void; onNew: () => void }) {
  const pkg = PACKAGES.find((p) => p.id === booking.package)
  const [confirm, setConfirm] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <section className="container-page grid gap-10 pt-32 pb-24 md:grid-cols-12 md:pt-40">
      <div className="md:col-span-7">
        <Label>
          <CalendarCheck className="size-4 text-olive" strokeWidth={1.75} aria-hidden /> Reference {booking.reference}
        </Label>
        <h1 ref={heading} tabIndex={-1} className="font-display mt-5 text-[clamp(3rem,7vw,7rem)] text-balance focus:outline-none">
          {BOOK.existingTitle}
        </h1>
        <p className="mt-6 max-w-lg text-[17px] leading-snug text-ink-2">{BOOK.successBody}</p>
        <StudioContact />
        <dl className="mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-ink pt-5">
          <div>
            <dt className="label-sm text-muted">Preferred time</dt>
            <dd className="mt-0.5 font-medium">
              {booking.date && longDate(booking.date)} at {booking.time}
            </dd>
          </div>
          <div>
            <dt className="label-sm text-muted">Service</dt>
            <dd className="mt-0.5 font-medium">{pkg?.name}</dd>
          </div>
          <div>
            <dt className="label-sm text-muted">Where</dt>
            <dd className="mt-0.5 font-medium">{BOOK.formats.find((f) => f.id === booking.format)?.label}</dd>
          </div>
          <div>
            <dt className="label-sm text-muted">Rooms</dt>
            <dd className="mt-0.5 font-medium">{booking.rooms?.join(', ')}</dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button icon onClick={() => downloadBrief(booking)}>Download brief</Button>
          <Button variant="outline" onClick={() => setConfirm(true)}>
            {BOOK.cancel}
          </Button>
          <Button variant="ghost" onClick={onNew}>
            Start a new brief
          </Button>
        </div>
      </div>
      {pkg && <Photo name={pkg.image} alt="" className="aspect-[4/5] md:col-span-4 md:col-start-9" />}
      <Modal open={confirm} onClose={() => setConfirm(false)} title={BOOK.cancel} description={BOOK.cancelConfirm}>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={() => setConfirm(false)}>
            Keep it
          </Button>
          <Button
            onClick={() => {
              setConfirm(false)
              onCancel()
            }}
          >
            Delete brief
          </Button>
        </div>
      </Modal>
    </section>
  )
}

export function Book() {
  const [params] = useSearchParams()
  const [draft, setDraft] = useBookingDraft()
  const [booking, setBooking] = useBooking()
  const { ids: savedIds, board } = useSaved()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [justBooked, setJustBooked] = useState(false)
  const [attachBoard, setAttachBoard] = useState(true)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)

  useEffect(() => {
    const p = params.get('package')
    if (p && PACKAGES.some((x) => x.id === p) && draft.package !== p) setDraft((d) => ({ ...d, package: p, format: d.format ?? 'home' }))
    // Only on arrival.
  }, [])

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    stepHeading.current?.focus()
  }, [step])

  const set = <K extends keyof BookingInput>(key: K, value: BookingInput[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }))
  }

  if (booking && !justBooked)
    return (
      <Existing
        booking={booking}
        onCancel={() => {
          setBooking(null)
          toast('Brief deleted')
        }}
        onNew={() => setBooking(null)}
      />
    )

  if (booking && justBooked)
    return (
      <section className="container-page pt-32 pb-24 md:pt-40" aria-live="polite">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
          <span className="round grid size-14 place-items-center rounded-full bg-olive text-snow">
            <Check className="size-6" strokeWidth={2} aria-hidden />
          </span>
          <h1 className="font-display mt-8 text-[clamp(3rem,8vw,8rem)]">{BOOK.successTitle}</h1>
          <p className="mt-6 text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] tracking-[-0.03em]">
            {booking.date && longDate(booking.date)} at {booking.time}. Reference <strong className="font-semibold">{booking.reference}</strong>.
          </p>
          <p className="mt-4 max-w-lg text-[16px] text-ink-2">{BOOK.successBody}</p>
        <StudioContact />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/portfolio" icon>
              Keep browsing rooms
            </ButtonLink>
            <Button icon onClick={() => downloadBrief(booking)}>Download brief</Button>
            <Button variant="outline" onClick={() => setJustBooked(false)}>
              Manage brief
            </Button>
          </div>
        </motion.div>
      </section>
    )

  const payload = (): BookingInput => ({
    ...draft,
    savedRooms: attachBoard && savedIds.length ? savedIds : undefined,
  })

  const next = () => {
    const e = validateBookingStep(step, payload())
    setErrors(e)
    if (Object.keys(e).length) return
    setStep((s) => s + 1)
  }

  const submit = () => {
    const body = payload()
    const errors = validateBooking(body)
    setErrors(errors)
    if (Object.keys(errors).length) {
      const target = STEP_FIELDS.findIndex(fields => fields.some(f => errors[f]))
      if (target >= 0) setStep(target)
      return
    }
    const createdAt = Date.now()
    setBooking({ ...body, reference: 'BP-' + createdAt.toString(36).toUpperCase(), createdAt,
      roomNotes: Object.fromEntries((body.savedRooms ?? []).map(id => [id, board[id].note])) })
    setDraft(null)
    setJustBooked(true)
    window.scrollTo({ top: 0 })
  }

  const titles = ['Choose a service', 'Tell us about the rooms', 'Your preferred date and time', 'Contact details for your brief']

  return (
    <section className="container-page pt-28 pb-24 md:pt-36">
      <Label>{BOOK.label}</Label>
      <h1 className="font-display mt-5 animate-rise text-[clamp(3rem,7vw,7rem)] text-balance">{BOOK.title}</h1>
      <p className="mt-5 max-w-lg text-[17px] leading-snug text-ink-2">{BOOK.intro}</p>
      <StudioContact />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Stepper steps={BOOK.steps} current={step} onSelect={setStep} />
          <form
            noValidate
            className="mt-10"
            onSubmit={(e) => {
              e.preventDefault()
              if (step < 3) next()
              else void submit()
            }}
          >
            <h2 ref={stepHeading} tabIndex={-1} className="text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-medium tracking-[-0.045em] focus:outline-none">
              {titles[step]}
            </h2>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col gap-8"
              >
                {step === 0 && (
                  <>
                    <fieldset aria-describedby={errors.package ? 'pkg-msg' : undefined}>
                      <legend className="mb-3 text-[14px] font-medium text-ink-2">Service</legend>
                      <div className="grid gap-2">
                        {PACKAGES.map((p) => (
                          <label key={p.id} className="relative block cursor-pointer">
                            <input type="radio" name="package" value={p.id} checked={draft.package === p.id} onChange={() => set('package', p.id)} className="peer sr-only" />
                            <span className="flex items-center gap-4 rounded-[var(--radius-md)] border border-line-strong bg-card p-4 transition-colors hover:border-ink peer-checked:border-ink peer-checked:shadow-[inset_0_0_0_1px_var(--color-ink)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink">
                              <span className="label-sm w-6 tabular-nums text-muted">{p.number}</span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[18px] font-medium tracking-[-0.03em]">{p.name}</span>
                                <span className="block text-sm text-muted">{p.summary}</span>
                              </span>
                              <span className={cx('round grid size-6 shrink-0 place-items-center rounded-full border', draft.package === p.id ? 'border-ink bg-ink text-paper' : 'border-line-strong text-transparent')} aria-hidden>
                                <Check className="size-3.5" strokeWidth={2.5} />
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.package && (
                        <p id="pkg-msg" className="mt-2 text-[13px] font-medium text-danger">
                          {errors.package}
                        </p>
                      )}
                    </fieldset>
                    <ChoiceChips
                      label="Where shall we meet?"
                      name="format"
                      options={BOOK.formats.map((f) => ({ value: f.id, label: f.label }))}
                      value={draft.format ?? ''}
                      onChange={(v) => set('format', v)}
                      error={errors.format}
                    />
                  </>
                )}

                {step === 1 && (
                  <>
                    <ChoiceChips
                      label="Which rooms?"
                      name="rooms"
                      multiple
                      options={ROOM_TYPES}
                      value={draft.rooms ?? []}
                      onChange={(v) => {
                        const cur = draft.rooms ?? []
                        set('rooms', cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v])
                      }}
                      error={errors.rooms}
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <SelectField
                        label="Property"
                        options={BOOK.propertyTypes}
                        placeholder="Choose one"
                        value={draft.property ?? ''}
                        onChange={(e) => set('property', e.target.value)}
                        error={errors.property}
                      />
                      <TextField
                        label="Postcode"
                        autoComplete="postal-code"
                        value={draft.postcode ?? ''}
                        onChange={(e) => set('postcode', e.target.value)}
                        error={errors.postcode}
                        hint="Postal code of the project site"
                      />
                    </div>
                    <ChoiceChips label="Overall budget, including furniture and works" name="budget" options={BOOK.budgets} value={draft.budget ?? ''} onChange={(v) => set('budget', v)} error={errors.budget} />
                  </>
                )}

                {step === 2 && (
                  <>
                    <DayPicker
                      value={draft.date}
                      onChange={(iso) => {
                        setDraft((d) => ({ ...d, date: iso, time: undefined }))
                        setErrors((e) => ({ ...e, date: '', time: '' }))
                      }}
                      error={errors.date}
                    />
                    <TextField label="Preferred time (IST)" type="time" value={draft.time ?? ''} onChange={(e) => set('time', e.target.value)} error={errors.time} />
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextField label="Full name" autoComplete="name" value={draft.name ?? ''} onChange={(e) => set('name', e.target.value)} error={errors.name} />
                      <TextField label="Phone" type="tel" autoComplete="tel" optional value={draft.phone ?? ''} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
                    </div>
                    <TextArea
                      label="Anything we should know?"
                      optional
                      maxLength={2000}
                      value={draft.notes ?? ''}
                      onChange={(e) => set('notes', e.target.value)}
                      error={errors.notes}
                      placeholder="Timings, pets, the one thing that has to stay"
                    />
                    {savedIds.length > 0 && (
                      <div className="rounded-[var(--radius-md)] bg-olive-soft p-4">
                        <Checkbox
                          label={BOOK.attachBoard}
                          description={`${savedIds.length} saved ${savedIds.length === 1 ? 'room' : 'rooms'}`}
                          checked={attachBoard}
                          onChange={(e) => setAttachBoard(e.target.checked)}
                        />
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className={cx(step === 0 && 'invisible')}>
                Back
              </Button>
              <Button type="submit" icon size="lg">
                {step < 3 ? 'Continue' : 'Save brief'}
              </Button>
            </div>
          </form>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-24">
            <Summary draft={draft} />
          </div>
        </div>
      </div>
    </section>
  )
}
