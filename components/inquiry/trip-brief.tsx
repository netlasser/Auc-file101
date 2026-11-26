'use client'

import { Suspense, useEffect, useRef, useState, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, CircleCheck, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { isServiceId, services, serviceById, type ServiceId } from '@/lib/services'
import {
  countryCodes,
  emptyInquiry,
  selectedServices,
  validateInquiry,
  type InquiryData,
  type InquiryErrors,
  type InquiryField,
} from '@/lib/inquiry/schema'
import { submitInquiry } from '@/lib/inquiry/actions'
import { buildTripBriefMessage } from '@/lib/whatsapp'
import { siteConfig, PLACEHOLDER } from '@/lib/site-config'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { Field, Input, Select, Textarea } from './fields'

type Step = 'basics' | 'details' | 'review' | 'confirmed'

const FLOW_STEPS = [
  { key: 'basics', label: 'Basics' },
  { key: 'details', label: 'Trip details' },
  { key: 'review', label: 'Review' },
] as const

const JOURNEY_STEPS = [
  { num: '01', title: 'Trip brief' },
  { num: '02', title: 'Review with Eagle' },
  { num: '03', title: 'Suitable options' },
  { num: '04', title: 'Customer approval' },
  { num: '05', title: 'Payment' },
  { num: '06', title: 'Booking confirmation' },
]

const FIELD_ORDER: InquiryField[] = [
  'destination',
  'travelPeriod',
  'travelers',
  'accommodation',
  'notes',
  'departureCity',
  'tripType',
  'departureDate',
  'returnDate',
  'travelClass',
  'visaPurpose',
  'checkIn',
  'checkOut',
  'pickupLocation',
  'pickupDate',
  'dropoffDate',
  'fullName',
  'phone',
  'email',
]

const visaPurposes = ['Tourism or visiting', 'Study', 'Business', 'Visiting family', 'Medical', 'Other']
const travelClasses = ['Economy', 'Premium economy', 'Business', 'First']

const fid = (field: string) => `tb-${field}`

type BasicsDateField = 'departureDate' | 'checkIn' | 'pickupDate' | 'travelPeriod'

/** Where the basics-step date lands, so it flows into the right detail field. */
function basicsDateField(ids: ServiceId[]): BasicsDateField {
  if (ids.length === 1) {
    switch (ids[0]) {
      case 'flights':
        return 'departureDate'
      case 'hotels':
        return 'checkIn'
      case 'car-rental':
        return 'pickupDate'
      default:
        return 'travelPeriod'
    }
  }
  return 'travelPeriod'
}

function readBasicsDate(data: InquiryData, ids: ServiceId[]): string {
  return String(data[basicsDateField(ids)] ?? '')
}

function destinationLabel(ids: ServiceId[]): string {
  if (ids.length !== 1) return 'Destination or region'
  switch (ids[0]) {
    case 'flights':
      return 'Where are you flying to?'
    case 'visa':
      return 'Destination country'
    case 'tours':
      return 'Destination or preferred region'
    case 'hotels':
      return 'Location'
    default:
      return 'Destination'
  }
}

function notesLabel(ids: ServiceId[]): string {
  if (ids.length !== 1) return 'Additional requirements'
  switch (ids[0]) {
    case 'flights':
      return 'Baggage or seating notes'
    case 'visa':
      return 'Preparation questions'
    case 'car-rental':
      return 'Transport requirements'
    case 'hotels':
      return 'Room or accommodation requirements'
    default:
      return 'Additional requirements'
  }
}

function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        active
          ? 'border-gold bg-gold/15 text-foreground'
          : 'border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground',
        className,
      )}
    >
      {active && <Check className="size-4 shrink-0 text-gold" strokeWidth={2.5} aria-hidden />}
      {children}
    </button>
  )
}

function JourneyRoadmap() {
  const doneIndexes = [0]
  const nextIndex = 1
  return (
    <div className="mt-8 border-t border-border pt-6">
      <p className="text-sm font-semibold text-muted-foreground">Next in the journey</p>
      <ol className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOURNEY_STEPS.map((s, i) => {
          const done = doneIndexes.includes(i)
          const next = i === nextIndex
          return (
            <li
              key={s.num}
              className={cn(
                'flex items-start gap-3 border-t pt-3',
                done ? 'border-success/50' : next ? 'border-gold' : 'border-border',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 font-mono text-xs font-semibold tabular-nums',
                  done ? 'text-success' : next ? 'text-gold' : 'text-muted-foreground',
                )}
              >
                {s.num}
              </span>
              {done && <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />}
              <div className="min-w-0">
                <p className={cn('text-sm font-medium', next ? 'text-foreground' : done ? 'text-foreground' : 'text-muted-foreground')}>
                  {done && <span className="sr-only">Completed: </span>}
                  {next && <span className="sr-only">Next: </span>}
                  {s.title}
                </p>
                {next && <p className="text-xs text-gold">Next in the journey</p>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

type ServicePrefill = { ids: ServiceId[]; multi: boolean }

/** Reads destination and service query params for prefill; lives behind its own Suspense boundary. */
function QueryPrefill({
  onDestination,
  onService,
}: {
  onDestination: (value: string) => void
  onService: (prefill: ServicePrefill) => void
}) {
  const params = useSearchParams()
  useEffect(() => {
    const destination = params.get('destination')?.trim()
    if (destination) onDestination(destination.slice(0, 120))

    const fromList = (params.get('services') ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(isServiceId)
    const ids = Array.from(new Set(fromList))
    const single = params.get('service')?.trim()

    if (single === 'multiple') {
      onService({ ids, multi: true })
      return
    }
    if (isServiceId(single)) {
      onService({ ids: [single], multi: false })
      return
    }
    if (ids.length > 0) onService({ ids, multi: ids.length > 1 })
  }, [params, onDestination, onService])
  return null
}

export function TripBrief() {
  const [data, setData] = useState<InquiryData>(() => ({ ...emptyInquiry }))
  const [step, setStep] = useState<Step>('basics')
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [serviceError, setServiceError] = useState<string | undefined>()
  const [multiMode, setMultiMode] = useState(false)
  const [pending, startTransition] = useTransition()

  const headingRef = useRef<HTMLHeadingElement>(null)
  const chipGroupRef = useRef<HTMLDivElement>(null)
  const firstRenderRef = useRef(true)
  const destinationDirtyRef = useRef(false)
  const appliedDestinationRef = useRef<string | null>(null)
  const serviceDirtyRef = useRef(false)
  const appliedServiceRef = useRef<string | null>(null)
  const destinationPrefillRef = useRef<(value: string) => void>(() => {})
  const servicePrefillRef = useRef<(prefill: ServicePrefill) => void>(() => {})

  const selected = selectedServices(data)

  destinationPrefillRef.current = (value: string) => {
    if (destinationDirtyRef.current || appliedDestinationRef.current === value) return
    appliedDestinationRef.current = value
    setData((prev) => ({ ...prev, destination: value }))
    setErrors((prev) => {
      if (!prev.destination) return prev
      const next = { ...prev }
      delete next.destination
      return next
    })
  }

  servicePrefillRef.current = ({ ids, multi }: ServicePrefill) => {
    if (serviceDirtyRef.current) return
    const key = `${multi ? 'multi' : 'single'}:${ids.join(',')}`
    if (appliedServiceRef.current === key) return
    appliedServiceRef.current = key
    setMultiMode(multi)
    setData((prev) => ({ ...prev, services: ids, service: ids[0] ?? '' }))
    setServiceError(undefined)
    setErrors((prev) => {
      if (!prev.service) return prev
      const next = { ...prev }
      delete next.service
      return next
    })
  }

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  const set = <K extends keyof InquiryData>(key: K, value: InquiryData[K]) => {
    if (key === 'destination') destinationDirtyRef.current = true
    if (key === 'service' || key === 'services') serviceDirtyRef.current = true
    setData((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key as InquiryField]) return prev
      const next = { ...prev }
      delete next[key as InquiryField]
      return next
    })
  }

  const setSharedDate = (value: string) => {
    setData((prev) => ({ ...prev, departureDate: value, checkIn: value, pickupDate: value, travelPeriod: value }))
    setErrors((prev) => {
      let changed = false
      const next = { ...prev }
      for (const field of ['departureDate', 'checkIn', 'pickupDate', 'travelPeriod'] as const) {
        if (next[field]) {
          delete next[field]
          changed = true
        }
      }
      return changed ? next : prev
    })
  }

  const setServices = (ids: ServiceId[]) => {
    serviceDirtyRef.current = true
    setData((prev) => ({ ...prev, services: ids, service: ids[0] ?? '' }))
    setServiceError(undefined)
    setErrors((prev) => {
      if (!prev.service) return prev
      const next = { ...prev }
      delete next.service
      return next
    })
  }

  const toggleService = (id: ServiceId) => {
    if (multiMode) {
      const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]
      setServices(next)
    } else {
      setServices(selected.length === 1 && selected[0] === id ? [] : [id])
    }
  }

  const toggleMultiMode = () => {
    serviceDirtyRef.current = true
    if (multiMode) {
      setMultiMode(false)
      if (selected.length > 1) setServices(selected.slice(0, 1))
    } else {
      setMultiMode(true)
      setServiceError(undefined)
    }
  }

  const focusFirstError = (errs: InquiryErrors) => {
    const field = FIELD_ORDER.find((f) => errs[f])
    if (field) {
      requestAnimationFrame(() => document.getElementById(fid(field))?.focus())
    }
  }

  const continueToDetails = () => {
    const errs: InquiryErrors = {}
    if (selected.length === 0) {
      setServiceError('Choose the service you need help with.')
      requestAnimationFrame(() => chipGroupRef.current?.focus())
      return
    }
    if (multiMode && selected.length < 2) {
      setServiceError('Choose at least two services, or turn off “Multiple services”.')
      requestAnimationFrame(() => chipGroupRef.current?.focus())
      return
    }
    setServiceError(undefined)
    const travelers = Number(data.travelers)
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 99) {
      errs.travelers = 'Enter the number of travelers (1–99).'
    }
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs)
      return
    }
    setStep('details')
  }

  const continueToReview = () => {
    const errs = validateInquiry(data)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs)
      return
    }
    setStep('review')
  }

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await submitInquiry(data)
      if (result.status === 'invalid') {
        setErrors(result.errors)
        setStep('details')
        requestAnimationFrame(() => focusFirstError(result.errors))
        return
      }
      setErrors({})
      setStep('confirmed')
    })
  }

  const flowIndex = step === 'basics' ? 0 : step === 'details' ? 1 : 2
  const briefMessage = buildTripBriefMessage(data)
  const showDestination = selected.some((s) => s !== 'car-rental')
  const showTravelPeriod = selected.includes('visa') || selected.includes('tours') || Boolean(data.travelPeriod)
  const showAccommodation = selected.includes('tours') || selected.includes('hotels')
  const showInterests = selected.includes('tours')
  const travelersLabel =
    selected.length === 1 && selected[0] === 'hotels' ? 'Number of guests' : 'Number of travelers'

  const heading =
    step === 'basics'
      ? 'Start with the basics'
      : step === 'details'
        ? 'Add trip details'
        : step === 'review'
          ? 'Review your trip brief'
          : 'Your trip brief has been prepared.'

  const description =
    step === 'basics'
      ? 'Share what you know. You can add more details next — partial plans are fine.'
      : step === 'details'
        ? 'The fields below depend on the services you chose. Share what you know so far.'
        : step === 'review'
          ? 'Check everything below, then prepare your brief to continue the conversation with Eagle Travel.'
          : 'Continue through WhatsApp, phone or email to complete the conversation with Eagle Travel. This is not yet a confirmed booking or payment.'

  return (
    <div id="trip-brief" className="scroll-mt-24 border border-border border-t-2 border-t-gold bg-surface/60 p-5 sm:p-7 md:p-9">
      <Suspense fallback={null}>
        <QueryPrefill
          onDestination={(value) => destinationPrefillRef.current(value)}
          onService={(prefill) => servicePrefillRef.current(prefill)}
        />
      </Suspense>

      <div className="flex flex-col gap-1.5">
        <h2
          id="trip-brief-heading"
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-semibold tracking-[-0.02em] text-foreground outline-none md:text-3xl"
        >
          {heading}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>
      </div>

      {step !== 'confirmed' && (
        <ol aria-label="Trip brief progress" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          {FLOW_STEPS.map((s, i) => {
            const state = i < flowIndex ? 'done' : i === flowIndex ? 'current' : 'todo'
            return (
              <li
                key={s.key}
                aria-current={state === 'current' ? 'step' : undefined}
                className={cn(
                  'flex items-center gap-2 text-xs font-semibold',
                  state === 'current' ? 'text-foreground' : state === 'done' ? 'text-brand-blue' : 'text-muted-foreground',
                )}
              >
                {state === 'done' ? (
                  <Check className="size-3.5 text-success" strokeWidth={2.5} aria-hidden />
                ) : (
                  <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                )}
                {s.label}
              </li>
            )
          })}
        </ol>
      )}

      {step === 'basics' && (
        <div className="mt-8">
          <fieldset>
            <legend className="text-sm font-medium text-foreground">What do you need help with?</legend>
            <div
              ref={chipGroupRef}
              tabIndex={-1}
              className="mt-3 flex flex-wrap gap-2 outline-none"
              aria-describedby={serviceError ? 'tb-service-error' : undefined}
            >
              {services.map((s) => {
                const active = multiMode ? selected.includes(s.id) : selected.length === 1 && selected[0] === s.id
                const Icon = s.icon
                return (
                  <Chip key={s.id} active={active} onClick={() => toggleService(s.id)}>
                    <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
                    {s.choiceLabel}
                  </Chip>
                )
              })}
              <Chip active={multiMode} onClick={toggleMultiMode} className={multiMode ? '' : 'border-dashed'}>
                Multiple services
              </Chip>
            </div>
            {serviceError && (
              <p id="tb-service-error" role="alert" className="mt-2 text-xs font-medium text-destructive">
                {serviceError}
              </p>
            )}
            {multiMode && !serviceError && (
              <p className="mt-2 text-xs text-muted-foreground">Select at least two services.</p>
            )}
          </fieldset>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field id={fid('destination')} label="Where are you going?" error={errors.destination} optional>
              {(a) => (
                <Input
                  {...a}
                  value={data.destination}
                  onChange={(e) => set('destination', e.target.value)}
                  placeholder="City, country, or tour idea"
                />
              )}
            </Field>
            <Field
              id={fid('basics-date')}
              label="When are you thinking of going?"
              error={errors[basicsDateField(selected)]}
              optional
            >
              {(a) => (
                <Input
                  {...a}
                  type="date"
                  value={readBasicsDate(data, selected)}
                  onChange={(e) => setSharedDate(e.target.value)}
                />
              )}
            </Field>
            <Field id={fid('travelers')} label="Number of travelers" error={errors.travelers}>
              {(a) => (
                <Input
                  {...a}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={99}
                  value={data.travelers}
                  onChange={(e) => set('travelers', e.target.value)}
                />
              )}
            </Field>
          </div>

          <div className="mt-8 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={continueToDetails}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Continue to trip brief
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </div>
      )}

      {step === 'details' && (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            Details for:{' '}
            <span className="font-medium text-foreground">
              {selected.map((id) => serviceById(id).choiceLabel).join(' · ')}
            </span>
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {showDestination && (
              <Field
                id={fid('destination')}
                label={destinationLabel(selected)}
                error={errors.destination}
                className="sm:col-span-2"
              >
                {(a) => (
                  <Input
                    {...a}
                    value={data.destination}
                    onChange={(e) => set('destination', e.target.value)}
                    placeholder="City, country, or tour idea"
                  />
                )}
              </Field>
            )}
            {showTravelPeriod && (
              <Field
                id={fid('travelPeriod')}
                label={selected.includes('visa') || selected.includes('tours') ? 'Travel period' : 'Preferred travel period (approximate)'}
                error={errors.travelPeriod}
                optional
              >
                {(a) => (
                  <Input
                    {...a}
                    value={data.travelPeriod}
                    onChange={(e) => set('travelPeriod', e.target.value)}
                    placeholder="e.g. 12–20 March, or a single date"
                  />
                )}
              </Field>
            )}
            <Field id={fid('travelers')} label={travelersLabel} error={errors.travelers}>
              {(a) => (
                <Input
                  {...a}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={99}
                  value={data.travelers}
                  onChange={(e) => set('travelers', e.target.value)}
                />
              )}
            </Field>
            {showAccommodation && (
              <Field
                id={fid('accommodation')}
                label={
                  selected.includes('hotels') && !selected.includes('tours')
                    ? 'Room or accommodation requirements'
                    : 'Accommodation and transport needs'
                }
                error={errors.accommodation}
                optional
                className="sm:col-span-2"
              >
                {(a) => (
                  <Textarea
                    {...a}
                    value={data.accommodation}
                    onChange={(e) => set('accommodation', e.target.value)}
                    placeholder="Room type, budget, accessibility, transfers…"
                  />
                )}
              </Field>
            )}
            {showInterests && (
              <Field id={fid('interests')} label="Interests" error={errors.interests} optional className="sm:col-span-2">
                {(a) => (
                  <Textarea
                    {...a}
                    value={data.interests}
                    onChange={(e) => set('interests', e.target.value)}
                    placeholder="Wildlife, history, family-friendly, food…"
                  />
                )}
              </Field>
            )}
            <Field
              id={fid('notes')}
              label={notesLabel(selected)}
              error={errors.notes}
              optional
              className="sm:col-span-2"
            >
              {(a) => (
                <Textarea
                  {...a}
                  value={data.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  placeholder="Anything else that would help us understand your trip"
                />
              )}
            </Field>
          </div>

          {selected.includes('flights') && (
            <fieldset className="mt-8 border-t border-border pt-6">
              <legend className="text-sm font-medium text-foreground">Flights</legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field id={fid('departureCity')} label="Departure location" error={errors.departureCity}>
                  {(a) => (
                    <Input
                      {...a}
                      value={data.departureCity}
                      onChange={(e) => set('departureCity', e.target.value)}
                      placeholder="Addis Ababa"
                    />
                  )}
                </Field>
                <Field id={fid('tripType')} label="One-way or return" error={errors.tripType}>
                  {(a) => (
                    <Select
                      {...a}
                      value={data.tripType}
                      onChange={(e) => set('tripType', e.target.value as 'return' | 'one-way')}
                    >
                      <option value="return">Return</option>
                      <option value="one-way">One-way</option>
                    </Select>
                  )}
                </Field>
                <Field id={fid('departureDate')} label="Departure date" error={errors.departureDate}>
                  {(a) => (
                    <Input
                      {...a}
                      type="date"
                      value={data.departureDate}
                      onChange={(e) => setSharedDate(e.target.value)}
                    />
                  )}
                </Field>
                {data.tripType === 'return' && (
                  <Field id={fid('returnDate')} label="Return date" error={errors.returnDate}>
                    {(a) => (
                      <Input
                        {...a}
                        type="date"
                        value={data.returnDate}
                        onChange={(e) => set('returnDate', e.target.value)}
                      />
                    )}
                  </Field>
                )}
                <Field id={fid('travelClass')} label="Travel class" optional error={errors.travelClass}>
                  {(a) => (
                    <Select {...a} value={data.travelClass} onChange={(e) => set('travelClass', e.target.value)}>
                      {travelClasses.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </Select>
                  )}
                </Field>
              </div>
            </fieldset>
          )}

          {selected.includes('visa') && (
            <fieldset className="mt-8 border-t border-border pt-6">
              <legend className="text-sm font-medium text-foreground">Visa assistance</legend>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                We help organize your application file. Final decisions remain with the relevant authorities.
              </p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field id={fid('visaPurpose')} label="Purpose of travel" error={errors.visaPurpose}>
                  {(a) => (
                    <Select {...a} value={data.visaPurpose} onChange={(e) => set('visaPurpose', e.target.value)}>
                      <option value="">Choose a purpose</option>
                      {visaPurposes.map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </Select>
                  )}
                </Field>
              </div>
            </fieldset>
          )}

          {selected.includes('tours') && (
            <fieldset className="mt-8 border-t border-border pt-6">
              <legend className="text-sm font-medium text-foreground">Tours</legend>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                Share the shape of the trip you have in mind. A final itinerary is not required yet.
              </p>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field id={fid('tourDuration')} label="Preferred duration" optional error={errors.tourDuration}>
                  {(a) => (
                    <Select {...a} value={data.tourDuration} onChange={(e) => set('tourDuration', e.target.value)}>
                      <option value="">Not sure yet</option>
                      <option>Weekend (2–3 days)</option>
                      <option>4–6 days</option>
                      <option>1 week</option>
                      <option>10 days or more</option>
                    </Select>
                  )}
                </Field>
              </div>
            </fieldset>
          )}

          {selected.includes('hotels') && (
            <fieldset className="mt-8 border-t border-border pt-6">
              <legend className="text-sm font-medium text-foreground">Hotels</legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field id={fid('checkIn')} label="Check-in date" error={errors.checkIn}>
                  {(a) => (
                    <Input
                      {...a}
                      type="date"
                      value={data.checkIn}
                      onChange={(e) => setSharedDate(e.target.value)}
                    />
                  )}
                </Field>
                <Field id={fid('checkOut')} label="Check-out date" error={errors.checkOut}>
                  {(a) => (
                    <Input
                      {...a}
                      type="date"
                      value={data.checkOut}
                      onChange={(e) => set('checkOut', e.target.value)}
                    />
                  )}
                </Field>
              </div>
            </fieldset>
          )}

          {selected.includes('car-rental') && (
            <fieldset className="mt-8 border-t border-border pt-6">
              <legend className="text-sm font-medium text-foreground">Car rental</legend>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field id={fid('pickupLocation')} label="Pickup city or location" error={errors.pickupLocation}>
                  {(a) => (
                    <Input
                      {...a}
                      value={data.pickupLocation}
                      onChange={(e) => set('pickupLocation', e.target.value)}
                      placeholder="Airport, hotel, or city"
                    />
                  )}
                </Field>
                <Field id={fid('pickupDate')} label="Pickup date" error={errors.pickupDate}>
                  {(a) => (
                    <Input
                      {...a}
                      type="date"
                      value={data.pickupDate}
                      onChange={(e) => setSharedDate(e.target.value)}
                    />
                  )}
                </Field>
                <Field id={fid('dropoffDate')} label="Return date" error={errors.dropoffDate}>
                  {(a) => (
                    <Input
                      {...a}
                      type="date"
                      value={data.dropoffDate}
                      onChange={(e) => set('dropoffDate', e.target.value)}
                    />
                  )}
                </Field>
                <Field id={fid('vehicle')} label="Vehicle preference" optional error={errors.vehicle}>
                  {(a) => (
                    <Select {...a} value={data.vehicle} onChange={(e) => set('vehicle', e.target.value)}>
                      <option value="">No preference</option>
                      <option>Compact car</option>
                      <option>Sedan</option>
                      <option>SUV / 4x4</option>
                      <option>Minivan</option>
                      <option>With driver</option>
                    </Select>
                  )}
                </Field>
              </div>
            </fieldset>
          )}

          <fieldset className="mt-8 border-t border-border pt-6">
            <legend className="text-sm font-medium text-foreground">How we can reach you</legend>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <Field id={fid('fullName')} label="Full name" error={errors.fullName} className="sm:col-span-2">
                {(a) => (
                  <Input {...a} value={data.fullName} onChange={(e) => set('fullName', e.target.value)} autoComplete="name" />
                )}
              </Field>
              <div className="grid grid-cols-[7rem_1fr] gap-3">
                <Field id={fid('countryCode')} label="Country code" error={errors.countryCode}>
                  {(a) => (
                    <Select {...a} value={data.countryCode} onChange={(e) => set('countryCode', e.target.value)}>
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>
                <Field id={fid('phone')} label="Phone number" error={errors.phone}>
                  {(a) => (
                    <Input
                      {...a}
                      type="tel"
                      inputMode="tel"
                      value={data.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      placeholder="911 234 567"
                      autoComplete="tel"
                    />
                  )}
                </Field>
              </div>
              <Field id={fid('email')} label="Email address" optional error={errors.email}>
                {(a) => (
                  <Input
                    {...a}
                    type="email"
                    value={data.email}
                    onChange={(e) => set('email', e.target.value)}
                    autoComplete="email"
                  />
                )}
              </Field>
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep('basics')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
              Back
            </button>
            <button
              type="button"
              onClick={continueToReview}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Continue to review
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </div>
      )}

      {step === 'review' && (
        <div className="mt-8">
          <ReviewGroup
            title="Your trip"
            onEdit={() => setStep('basics')}
            rows={[
              { label: 'Services', value: selected.map((id) => serviceById(id).choiceLabel).join(' · ') },
              { label: 'Origin', value: data.departureCity || data.pickupLocation },
              { label: 'Destination', value: data.destination },
              {
                label: 'Preferred dates',
                value: readBasicsDate(data, selected),
              },
              { label: 'Travelers', value: data.travelers },
            ]}
          />

          {selected.map((id) => (
            <ReviewGroup
              key={id}
              title={serviceById(id).choiceLabel}
              onEdit={() => setStep('details')}
              rows={detailRows(data, id)}
            />
          ))}

          <ReviewGroup
            title="Additional requirements"
            onEdit={() => setStep('details')}
            rows={[{ label: notesLabel(selected), value: data.notes }]}
          />

          <ReviewGroup
            title="Contact"
            onEdit={() => setStep('details')}
            rows={[
              { label: 'Name', value: data.fullName },
              { label: 'Phone', value: `${data.countryCode} ${data.phone}`.trim() },
              { label: 'Email', value: data.email },
            ]}
          />

          <JourneyRoadmap />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={pending}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
            >
              {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
              {pending ? 'Preparing…' : 'Prepare trip brief'}
              {!pending && <ArrowRight className="size-4" strokeWidth={2} aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => setStep('details')}
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Edit trip details
            </button>
            <WhatsAppButton message={briefMessage} label="Continue on WhatsApp" variant="outline" size="lg" />
          </div>
        </div>
      )}

      {step === 'confirmed' && (
        <div className="mt-8">
          <div className="flex items-start gap-3">
            <CircleCheck className="mt-0.5 size-6 shrink-0 text-success" aria-hidden />
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Continue through WhatsApp, phone or email to complete the conversation with Eagle Travel. This is not
              yet a confirmed booking or payment.
            </p>
          </div>

          <JourneyRoadmap />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <WhatsAppButton message={briefMessage} label="Continue on WhatsApp" size="lg" />
            {siteConfig.email ? (
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Email us
              </a>
            ) : (
              <span className="inline-flex h-12 items-center rounded-md border border-dashed border-border px-6 text-sm text-muted-foreground">
                Email: {PLACEHOLDER}
              </span>
            )}
            {siteConfig.phone ? (
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Call us
              </a>
            ) : (
              <span className="inline-flex h-12 items-center rounded-md border border-dashed border-border px-6 text-sm text-muted-foreground">
                Phone: {PLACEHOLDER}
              </span>
            )}
            <button
              type="button"
              onClick={() => setStep('details')}
              className="inline-flex h-12 items-center justify-center rounded-md px-4 text-sm font-semibold text-brand-blue transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Edit trip details
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

type ReviewRow = { label: string; value?: string }

function ReviewGroup({
  title,
  rows,
  onEdit,
}: {
  title: string
  rows: ReviewRow[]
  onEdit?: () => void
}) {
  const visible = rows.filter((r) => r.value && r.value.trim())
  if (visible.length === 0) return null
  return (
    <section className="border-t border-border pt-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-brand-blue">{title}</h3>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Edit
          </button>
        )}
      </div>
      <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {visible.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-border/70 py-2 sm:block sm:border-0 sm:py-1">
            <dt className="text-xs text-muted-foreground">{r.label}</dt>
            <dd className="text-sm font-medium text-foreground sm:mt-0.5 sm:text-[0.95rem]">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function detailRows(data: InquiryData, id: ServiceId): ReviewRow[] {
  switch (id) {
    case 'flights':
      return [
        { label: 'From', value: data.departureCity },
        { label: 'To', value: data.destination },
        { label: 'Trip', value: data.tripType === 'return' ? 'Return' : 'One-way' },
        { label: 'Departure', value: data.departureDate },
        { label: 'Return', value: data.tripType === 'return' ? data.returnDate : undefined },
        { label: 'Class', value: data.travelClass },
      ]
    case 'visa':
      return [
        { label: 'Destination country', value: data.destination },
        { label: 'Purpose', value: data.visaPurpose },
        { label: 'Planned travel period', value: data.travelPeriod },
      ]
    case 'tours':
      return [
        { label: 'Destination', value: data.destination },
        { label: 'Duration', value: data.tourDuration },
        { label: 'Travel period', value: data.travelPeriod },
        { label: 'Interests', value: data.interests },
        { label: 'Accommodation and transport', value: data.accommodation },
      ]
    case 'hotels':
      return [
        { label: 'Destination', value: data.destination },
        { label: 'Check-in', value: data.checkIn },
        { label: 'Check-out', value: data.checkOut },
        { label: 'Room requirements', value: data.accommodation },
      ]
    case 'car-rental':
      return [
        { label: 'Pickup location', value: data.pickupLocation },
        { label: 'Pickup date', value: data.pickupDate },
        { label: 'Return date', value: data.dropoffDate },
        { label: 'Vehicle preference', value: data.vehicle },
      ]
  }
}
