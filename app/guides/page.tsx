import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { guides } from '@/lib/guides'
import { Container, Eyebrow } from '@/components/sections/shared'

export const metadata: Metadata = {
  title: 'Travel Guides',
  description:
    'Practical travel preparation guides for students, families and international travelers from Eagle Travel.',
}

export default function GuidesPage() {
  const [lead, ...rest] = guides

  return (
    <Container className="py-14 md:py-20">
      <Eyebrow>Travel guides</Eyebrow>
      <h1 className="mt-4 max-w-2xl text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] md:text-5xl md:leading-[1.08]">
        Prepare for your trip
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        General guidance to help you plan. Always check official sources for entry and visa requirements.
      </p>

      {/* Lead guide — editorial feature */}
      <Link href={`/guides/${lead.slug}`} className="group mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
          <Image
            src={lead.image}
            alt={lead.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-brand-blue">
            {lead.category} · {lead.readMinutes} min read
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-brand-blue md:text-3xl">
            {lead.title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{lead.excerpt}</p>
          <span className="mt-5 inline-block text-sm font-semibold text-brand-blue">Read the guide →</span>
        </div>
      </Link>

      {/* Remaining guides — rule-separated list */}
      <ul className="mt-16 border-t border-foreground/12">
        {rest.map((g) => (
          <li key={g.slug} className="border-b border-foreground/12">
            <Link href={`/guides/${g.slug}`} className="group grid gap-4 py-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
              <div>
                <p className="text-sm font-semibold text-brand-blue">
                  {g.category} · {g.readMinutes} min read
                </p>
                <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.015em] transition-colors group-hover:text-brand-blue md:text-2xl">
                  {g.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{g.excerpt}</p>
              </div>
              <div className="relative hidden aspect-[4/3] w-44 overflow-hidden md:block">
                <Image
                  src={g.image}
                  alt={g.imageAlt}
                  fill
                  sizes="176px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}
