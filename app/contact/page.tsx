import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { isServiceId } from '@/lib/services'
import { siteConfig } from '@/lib/site-config'
import type { InquiryData } from '@/lib/inquiry/schema'
import { Container, Eyebrow } from '@/components/sections/shared'
import { InquirySection } from '@/components/sections/inquiry-section'

export const metadata: Metadata = {
  title: 'Contact and Trip Inquiry',
  description: 'Send a travel inquiry or contact Eagle Travel and Tour in Addis Ababa, Asmara or Kampala.',
}

const param = (v: string | string[] | undefined) => (typeof v === 'string' ? v.slice(0, 120) : undefined)

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams
  const service = param(sp.service)
  const destination = param(sp.destination)
  const date = param(sp.date)
  const travelers = param(sp.travelers)

  const initial: Partial<InquiryData> = {}
  if (isServiceId(service)) initial.service = service
  else if (service === 'multiple') {
    initial.notes = 'Interested in coordinating multiple services.'
  }
  if (destination) {
    initial.destination = destination
    if (service === 'car-rental') initial.pickupLocation = destination
  }
  if (travelers && /^\d{1,2}$/.test(travelers)) initial.travelers = travelers
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    if (service === 'hotels') initial.checkIn = date
    else if (service === 'car-rental') initial.pickupDate = date
    else if (service === 'flights') initial.departureDate = date
    else initial.travelPeriod = date
  }

  const icon = { className: 'size-4 shrink-0 text-brand-blue', strokeWidth: 1.75, 'aria-hidden': true } as const

  return (
    <>
      <section className="border-b border-border">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-5xl md:leading-[1.08]">
              Plan your trip with our team
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Send an inquiry below, message us on WhatsApp, or reach any of our offices. A travel advisor will help
              with the next steps.
            </p>
          </div>

          {/* Offices as editorial rows, not cards */}
          <div className="lg:col-span-6">
            <ul className="border-t border-foreground/12">
              {siteConfig.offices.map((o) => (
                <li key={o.city} className="border-b border-foreground/12 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <div className="flex items-center gap-2.5">
                      <MapPin {...icon} />
                      <h2 className="text-base font-semibold tracking-[-0.01em] text-foreground">
                        {o.city}
                        <span className="ml-2 text-sm font-normal text-muted-foreground">{o.country}</span>
                      </h2>
                      {o.primary && (
                        <span className="bg-accent px-2 py-0.5 text-[0.7rem] font-semibold text-primary">
                          Main office
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                      <a
                        href={`tel:${o.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                      >
                        <Phone {...icon} />
                        {o.phone}
                      </a>
                      <a
                        href={`mailto:${o.email}`}
                        className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                      >
                        <Mail {...icon} />
                        {o.email}
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <InquirySection
        title="Tell us about your trip"
        description="Choose a service and share a few details. We will contact you to discuss options."
        initial={initial}
        whatsappMessage="Hello Eagle Travel, I would like help planning a trip."
      />
    </>
  )
}
