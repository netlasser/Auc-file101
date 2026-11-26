'use client'

import { useId, useRef, useState, useTransition, type FormEvent } from 'react'
import { Info, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { services, serviceById, type ServiceId } from '@/lib/services'
import {
  countryCodes,
  emptyInquiry,
  summarizeInquiry,
  validateInquiry,
  type InquiryData,
  type InquiryErrors,
  type InquiryField,
} from '@/lib/inquiry/schema'
import { submitInquiry } from '@/lib/inquiry/actions'
import { Field, Input, Select, Textarea } from './fields'
import { InquiryConfirmation } from './inquiry-confirmation'

type Props = {
  service?: ServiceId
  lockService?: boolean
  initial?: Partial<InquiryData>
}

const visaPurposes = ['Tourism or visiting', 'Study', 'Business', 'Visiting family', 'Medical', 'Other']
const travelClasses = ['Economy', 'Premium economy', 'Business', 'First']

export function InquiryForm({ service, lockService = false, initial }: Props) {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [data, setData] = useState<InquiryData>({ ...emptyInquiry, ...initial, ...(service ? { service } : {}) })
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [submitted, setSubmitted] = useState<InquiryData | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const id = (f: InquiryField) => `${uid}-${f}`
  const set = (field: InquiryField, value: string) => {
    setData((d) => ({ ...d, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }
  const bind = (field: InquiryField) => ({
    name: field,
    value: data[field] as string,
    onChange: (e: { target: { value: string } }) => set(field, e.target.value),
  })

  const focusFirstError = (errs: InquiryErrors) => {
    const first = Object.keys(errs)[0] as InquiryField | undefined
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setServerError(null)
    const clientErrors = validateInquiry(data)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) return focusFirstError(clientErrors)

    startTransition(async () => {
      try {
        const result = await submitInquiry(data)
        if (result.status === 'invalid') {
          setErrors(result.errors)
          focusFirstError(result.errors)
          return
        }
        setSubmitted(data)
      } catch {
        setServerError('We could not process your inquiry. Please try again or contact us on WhatsApp.')
      }
    })
  }

  if (submitted) {
    return (
      <InquiryConfirmation
        data={submitted}
        summary={summarizeInquiry(submitted)}
        onReset={() => {
          setSubmitted(null)
          setData({ ...emptyInquiry, ...(service ? { service } : {}) })
        }}
      />
    )
  }

  const today = new Date().toISOString().slice(0, 10)
  const s = data.service
  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-describedby={`${uid}-note`}>
      <p id={`${uid}-note`} className="flex gap-2.5 rounded-md border border-border bg-surface p-3 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-brand-blue" strokeWidth={1.75} aria-hidden="true" />
        <span>
          This is a request for assistance, not a booking. Our team will contact you to discuss options, availability and
          prices.
        </span>
      </p>

      {errorCount > 0 && (
        <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          Please check {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.
        </div>
      )}

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-3 text-base font-semibold text-foreground">Your trip</legend>

        {!lockService && (
          <Field id={id('service')} label="Service of interest" error={errors.service}>
            {(aria) => (
              <Select {...aria} {...bind('service')} required>
                <option value="">Choose a service</option>
                {services.map((sv) => (
                  <option key={sv.id} value={sv.id}>
                    {sv.inquiryLabel}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        )}

        {s === 'flights' && (
          <>
            <div role="radiogroup" aria-label="Trip type" className="flex gap-2">
              {(['return', 'one-way'] as const).map((t) => (
                <label
                  key={t}
                  className="inline-flex h-9 cursor-pointer items-center rounded-full border border-border px-4 text-sm font-medium has-checked:border-primary has-checked:bg-accent has-checked:text-primary has-focus-visible:outline-2 has-focus-visible:outline-ring"
                >
                  <input
                    type="radio"
                    name="tripType"
                    value={t}
                    checked={data.tripType === t}
                    onChange={() => set('tripType', t)}
                    className="sr-only"
                  />
                  {t === 'return' ? 'Return' : 'One-way'}
                </label>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id={id('departureCity')} label="Flying from" error={errors.departureCity}>
                {(aria) => <Input {...aria} {...bind('departureCity')} autoComplete="address-level2" />}
              </Field>
              <Field id={id('destination')} label="Flying to" error={errors.destination}>
                {(aria) => <Input {...aria} {...bind('destination')} placeholder="City or country" />}
              </Field>
              <Field id={id('departureDate')} label="Departure date" error={errors.departureDate}>
                {(aria) => <Input {...aria} {...bind('departureDate')} type="date" min={today} />}
              </Field>
              {data.tripType === 'return' && (
                <Field id={id('returnDate')} label="Return date" error={errors.returnDate}>
                  {(aria) => <Input {...aria} {...bind('returnDate')} type="date" min={data.departureDate || today} />}
                </Field>
              )}
              <Field id={id('travelers')} label="Travelers" error={errors.travelers}>
                {(aria) => <Input {...aria} {...bind('travelers')} type="number" min={1} max={99} inputMode="numeric" />}
              </Field>
              <Field id={id('travelClass')} label="Travel class" optional>
                {(aria) => (
                  <Select {...aria} {...bind('travelClass')}>
                    {travelClasses.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                )}
              </Field>
            </div>
          </>
        )}

        {s === 'visa' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={id('destination')} label="Destination country" error={errors.destination}>
              {(aria) => <Input {...aria} {...bind('destination')} placeholder="e.g. United Kingdom" />}
            </Field>
            <Field id={id('visaPurpose')} label="Purpose of travel" error={errors.visaPurpose}>
              {(aria) => (
                <Select {...aria} {...bind('visaPurpose')}>
                  <option value="">Choose a purpose</option>
                  {visaPurposes.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field id={id('travelPeriod')} label="Planned travel period" optional>
              {(aria) => <Input {...aria} {...bind('travelPeriod')} placeholder="e.g. September 2027" />}
            </Field>
            <Field id={id('travelers')} label="Number of applicants" error={errors.travelers}>
              {(aria) => <Input {...aria} {...bind('travelers')} type="number" min={1} max={99} inputMode="numeric" />}
            </Field>
          </div>
        )}

        {s === 'tours' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={id('destination')} label="Destination or tour" error={errors.destination} className="sm:col-span-2">
              {(aria) => <Input {...aria} {...bind('destination')} placeholder="e.g. Kenya safari, Istanbul city break" />}
            </Field>
            <Field id={id('tourDuration')} label="Preferred duration" optional>
              {(aria) => (
                <Select {...aria} {...bind('tourDuration')}>
                  <option value="">Not sure yet</option>
                  <option>Weekend (2–3 days)</option>
                  <option>4–6 days</option>
                  <option>1 week</option>
                  <option>10 days or more</option>
                </Select>
              )}
            </Field>
            <Field id={id('travelPeriod')} label="When would you like to travel?" optional>
              {(aria) => <Input {...aria} {...bind('travelPeriod')} placeholder="e.g. Late December" />}
            </Field>
            <Field id={id('travelers')} label="Group size" error={errors.travelers}>
              {(aria) => <Input {...aria} {...bind('travelers')} type="number" min={1} max={99} inputMode="numeric" />}
            </Field>
          </div>
        )}

        {s === 'hotels' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={id('destination')} label="City or area" error={errors.destination} className="sm:col-span-2">
              {(aria) => <Input {...aria} {...bind('destination')} placeholder="e.g. Dubai Marina" />}
            </Field>
            <Field id={id('checkIn')} label="Check-in" error={errors.checkIn}>
              {(aria) => <Input {...aria} {...bind('checkIn')} type="date" min={today} />}
            </Field>
            <Field id={id('checkOut')} label="Check-out" error={errors.checkOut}>
              {(aria) => <Input {...aria} {...bind('checkOut')} type="date" min={data.checkIn || today} />}
            </Field>
            <Field id={id('travelers')} label="Guests" error={errors.travelers}>
              {(aria) => <Input {...aria} {...bind('travelers')} type="number" min={1} max={99} inputMode="numeric" />}
            </Field>
            <Field id={id('accommodation')} label="Accommodation preferences" optional>
              {(aria) => <Input {...aria} {...bind('accommodation')} placeholder="e.g. 2 rooms, near city center" />}
            </Field>
          </div>
        )}

        {s === 'car-rental' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={id('pickupLocation')} label="Pickup location" error={errors.pickupLocation} className="sm:col-span-2">
              {(aria) => <Input {...aria} {...bind('pickupLocation')} placeholder="City, airport or hotel" />}
            </Field>
            <Field id={id('pickupDate')} label="Pickup date" error={errors.pickupDate}>
              {(aria) => <Input {...aria} {...bind('pickupDate')} type="date" min={today} />}
            </Field>
            <Field id={id('dropoffDate')} label="Return date" error={errors.dropoffDate}>
              {(aria) => <Input {...aria} {...bind('dropoffDate')} type="date" min={data.pickupDate || today} />}
            </Field>
            <Field id={id('vehicle')} label="Vehicle preference" optional>
              {(aria) => (
                <Select {...aria} {...bind('vehicle')}>
                  <option value="">No preference</option>
                  <option>Compact car</option>
                  <option>Sedan</option>
                  <option>SUV / 4x4</option>
                  <option>Minivan</option>
                  <option>With driver</option>
                </Select>
              )}
            </Field>
            <Field id={id('travelers')} label="Passengers" error={errors.travelers}>
              {(aria) => <Input {...aria} {...bind('travelers')} type="number" min={1} max={99} inputMode="numeric" />}
            </Field>
          </div>
        )}

        {!s && (
          <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
            Choose a service above to see the trip details we need.
          </p>
        )}
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-3 text-base font-semibold text-foreground">Your contact details</legend>
        <Field id={id('fullName')} label="Full name" error={errors.fullName}>
          {(aria) => <Input {...aria} {...bind('fullName')} autoComplete="name" />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)]">
          <Field id={id('countryCode')} label="Country code">
            {(aria) => (
              <Select {...aria} {...bind('countryCode')} autoComplete="tel-country-code">
                {countryCodes.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field
            id={id('phone')}
            label="Phone number"
            error={errors.phone}
            hint={data.countryCode === '+251' ? 'e.g. 0911 234 567 or 911 234 567' : 'Number without the country code'}
          >
            {(aria) => <Input {...aria} {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel-national" />}
          </Field>
        </div>
        <Field id={id('email')} label="Email address" optional error={errors.email}>
          {(aria) => <Input {...aria} {...bind('email')} type="email" autoComplete="email" />}
        </Field>
        <Field id={id('notes')} label="Additional requirements" optional>
          {(aria) => (
            <Textarea
              {...aria}
              {...bind('notes')}
              rows={3}
              placeholder="Flexible dates, budget, special assistance, children's ages…"
            />
          )}
        </Field>
      </fieldset>

      {serverError && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="gold" size="lg" disabled={pending} className="h-12 px-7 text-base font-semibold">
          {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {pending ? 'Sending inquiry…' : s ? `Send ${serviceById(s as ServiceId).inquiryLabel.toLowerCase()} inquiry` : 'Send inquiry'}
        </Button>
        <p className="text-xs text-muted-foreground">
          By sending, you agree that we may contact you about this inquiry. See our{' '}
          <a href="/privacy" className="underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  )
}
