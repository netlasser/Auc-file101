import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { destinations } from '@/lib/destinations'
import { serviceById } from '@/lib/services'
import { Container, Eyebrow } from '@/components/sections/shared'

export const metadata: Metadata = {
  title: 'Destinations',
  description:
    'Destinations Eagle Travel and Tour can help travelers in Ethiopia organize: Dubai, Istanbul, Nairobi, Cairo, London, Paris and more.',
}

export default function DestinationsPage() {
  return (
    <section className="border-b border-border">
      <Container className="py-14 md:py-20">
        <Eyebrow>Destinations</Eyebrow>
        <h1 className="mt-4 max-w-2xl text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-5xl md:leading-[1.08]">
          Plan from Ethiopia to wherever you’re going next
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Explore destinations we can help organize for travelers starting from Ethiopia. Ask us about another place
          you would like to go.
        </p>

        <ul className="mt-12 border-t border-foreground/12">
          {destinations.map((d) => (
            <li key={d.slug} className="border-b border-foreground/12">
              <div className="grid gap-5 py-7 md:grid-cols-12 md:items-center md:gap-8">
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm md:col-span-3 md:aspect-[4/3]">
                  <Image
                    src={d.image}
                    alt={d.imageAlt}
                    fill
                    sizes="(min-width: 768px) 25vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="md:col-span-6">
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
                    {d.name}
                    <span className="ml-2 text-sm font-normal text-muted-foreground">{d.country}</span>
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{d.description}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {d.services.map((id) => serviceById(id).choiceLabel).join(' · ')}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href={`/plan?destination=${encodeURIComponent(d.name)}#trip-brief`}
                    className="inline-flex text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Ask about traveling from Ethiopia to {d.name} →
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Don’t see your destination? Start a trip brief and tell us where you would like to go.
        </p>
        <Link
          href="/plan"
          className="mt-4 inline-flex text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Start your trip brief →
        </Link>
      </Container>
    </section>
  )
}
