import Image from 'next/image'
import Link from 'next/link'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { Container } from '@/components/sections/shared'

const TRUST_ITEMS = [
  'No full booking required upfront',
  'Human advisor review',
  'Travel support from Ethiopia',
]

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-border bg-background pt-12 md:pt-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-brand-blue animate-eagle-fade-up">
              Travel planning from Ethiopia
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.15rem] lg:leading-[1.06] animate-eagle-fade-up"
              style={{ animationDelay: '60ms' }}
            >
              Plan your journey from Ethiopia with confidence.
            </h1>
            <p
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl animate-eagle-fade-up"
              style={{ animationDelay: '120ms' }}
            >
              Eagle Travel and Tour helps travelers in Ethiopia organize flights, visa assistance, tours, hotels and
              car rental. Share what you know about your journey, review the details and continue toward the next
              practical step without repeating your information.
            </p>

            <div
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center animate-eagle-fade-up"
              style={{ animationDelay: '180ms' }}
            >
              <Link
                href="/plan"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md bg-gold px-7 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Start your trip brief
              </Link>
              <WhatsAppButton
                message="Hello Eagle Travel, I would like to consult with a travel advisor about my trip."
                label="Talk to a travel advisor"
                variant="outline"
                size="lg"
              />
            </div>
          </div>

          <div className="lg:col-span-6 animate-eagle-fade-in">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/hero.jpg"
                alt="View of an aircraft wing above the clouds at sunrise"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-md border border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur">
                <p className="text-xs font-semibold text-brand-blue">Travel planning from Ethiopia</p>
                <p className="mt-1 text-xs font-semibold text-foreground">Addis Ababa · Ethiopia</p>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid gap-3 border-t border-border py-5 sm:grid-cols-3 md:mt-16">
          {TRUST_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
              <span aria-hidden className="size-1.5 shrink-0 bg-gold" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
