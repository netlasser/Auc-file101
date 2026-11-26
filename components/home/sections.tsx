import Link from 'next/link'
import { Container } from '@/components/sections/shared'
import { TripBrief } from '@/components/inquiry/trip-brief'
import { serviceById, services, type ServiceId } from '@/lib/services'
import { destinations } from '@/lib/destinations'
import { siteConfig } from '@/lib/site-config'

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'You send a trip brief',
    description: 'Destination, dates, travelers and the services you need. A finished plan is not required.',
  },
  {
    number: '02',
    title: 'An advisor reviews it',
    description: 'Someone at our Addis Ababa office reads the details and notes what is missing.',
  },
  {
    number: '03',
    title: 'We reply with options or questions',
    description: 'On WhatsApp, phone or email — the channel you chose in the brief.',
  },
  {
    number: '04',
    title: 'You approve before anything is booked',
    description: 'Nothing is confirmed or paid until you agree to the arrangement.',
  },
] as const

/** Homepage one-liners for each service (kept apart from the longer page summaries). */
const SERVICE_BLURBS: Record<ServiceId, string> = {
  flights: 'Route options and fare guidance for your dates.',
  visa: 'Guidance on organizing your application file. Final decisions remain with the relevant authorities.',
  tours: 'Travel experiences planned around your destination, dates and interests.',
  hotels: 'Accommodation options that fit your destination and stay.',
  'car-rental': 'Ground transport for the practical parts of your itinerary.',
}

function serviceNames(ids: readonly ServiceId[]) {
  return ids.map((id) => serviceById(id)?.choiceLabel ?? id).join(' · ')
}

export function TripBriefSection() {
  return (
    <section aria-label="Trip brief" className="border-b border-border bg-surface/50 py-14 md:py-20">
      <Container className="max-w-5xl">
        <TripBrief />
        <div className="mt-5 flex justify-end">
          <Link
            href="/plan"
            className="text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Open the full trip planning page →
          </Link>
        </div>
      </Container>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2
            id="how-it-works-title"
            className="text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl"
          >
            What happens after you send your brief
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Send what you know — even a rough idea is enough to start. We take it from there.
          </p>
        </div>

        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className="relative border-t border-border py-7 pr-8 lg:last:pr-0">
              <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-gold" />
              <p className="font-mono text-xs font-semibold text-gold tabular-nums">{step.number}</p>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.01em] text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function ServicePreview() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 border-t border-border py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="services-title" className="text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl">
              What we arrange
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Five services in one trip brief, reviewed by an Eagle advisor in Addis Ababa.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Ask about a service
          </Link>
        </div>

        <ul className="mt-10">
          {services.map((service) => (
            <li key={service.id} className="border-t border-border last:border-b">
              <Link
                href={service.href}
                className="group grid grid-cols-1 gap-x-5 gap-y-1.5 py-5 md:grid-cols-[14rem_1fr_auto] md:items-baseline md:gap-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="text-lg font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-blue">
                  {service.label}
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {SERVICE_BLURBS[service.id]}
                </span>
                <span
                  aria-hidden
                  className="hidden text-lg text-foreground transition-transform group-hover:translate-x-1 md:inline"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function Destinations() {
  const [lead, ...rest] = destinations

  return (
    <section id="destinations" aria-labelledby="destinations-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="destinations-title"
              className="max-w-2xl text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl"
            >
              Plan from Ethiopia to wherever you’re going next
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Explore destinations we can help organize for travelers starting from Ethiopia. Ask us about another
              place you would like to go.
            </p>
          </div>
          <Link
            href="/destinations"
            className="text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            View all destinations
          </Link>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
          <article className="md:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm md:aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element -- static public asset, unoptimized images */}
              <img
                src={lead.image}
                alt={lead.imageAlt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="mt-5">
              <p className="text-sm font-semibold text-brand-blue">Featured destination</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
                {lead.name}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{serviceNames(lead.services)}</p>
              <Link
                href={`/plan?destination=${encodeURIComponent(lead.name)}#trip-brief`}
                className="mt-4 inline-flex text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Ask about traveling from Ethiopia to {lead.name} →
              </Link>
            </div>
          </article>

          <div className="md:col-span-5">
            <ul>
              {rest.map((destination) => (
                <li key={destination.name} className="border-t border-border last:border-b">
                  <Link
                    href={`/plan?destination=${encodeURIComponent(destination.name)}#trip-brief`}
                    className="group flex items-baseline justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <div>
                      <p className="text-base font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-blue">
                        {destination.name}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">{serviceNames(destination.services)}</p>
                    </div>
                    <span
                      aria-hidden
                      className="shrink-0 text-foreground transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function TrustSection() {
  const primaryOffice = siteConfig.offices.find((o) => o.primary) ?? siteConfig.offices[0]

  return (
    <section aria-labelledby="trust-title" className="border-t border-border py-16 md:py-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 id="trust-title" className="text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-4xl">
              Honest guidance from Addis Ababa
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Clear, practical guidance for students, families, business travelers and tourists in Ethiopia planning
              journeys from Addis Ababa and beyond.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="border-t border-border border-b py-5">
              <p className="text-base font-semibold tracking-[-0.02em] text-foreground">
                {primaryOffice.city}
                <span className="ml-2 text-sm font-normal text-muted-foreground">{primaryOffice.country}</span>
              </p>
              <div className="mt-2 flex flex-col gap-1 text-sm">
                {primaryOffice.phone && (
                  <a
                    href={`tel:${primaryOffice.phone.replace(/\s+/g, '')}`}
                    className="tabular-nums text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {primaryOffice.phone}
                  </a>
                )}
                {primaryOffice.email && (
                  <a
                    href={`mailto:${primaryOffice.email}`}
                    className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {primaryOffice.email}
                  </a>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Other office locations are listed on the{' '}
              <Link
                href="/contact"
                className="font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
