import type { Metadata } from 'next'
import Image from 'next/image'
import { Container, Eyebrow, SectionHeading } from '@/components/sections/shared'
import { FinalCta } from '@/components/sections/final-cta'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Eagle Travel and Tour helps travelers with flights, visas, tours, hotels and car rental from Addis Ababa, Asmara and Kampala.',
}

const values = [
  {
    title: 'Personal attention',
    body: 'Every inquiry is handled by a person who takes time to understand your plans.',
  },
  {
    title: 'Honesty',
    body: 'We explain options and conditions clearly, including what is outside our control.',
  },
  {
    title: 'Experience',
    body: 'Practical guidance for journeys of every size, from short domestic trips to complex international itineraries.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border">
        <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>About us</Eyebrow>
            <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-5xl md:leading-[1.08]">
              Helping people travel, one journey at a time
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                Eagle Travel and Tour supports students, families, business travelers and tourists with flights, visa
                preparation, tours, hotels and car rental. We believe good travel planning starts with listening.
              </p>
              <p className="text-base md:text-base">
                {/* Replace with the verified company history supplied by Eagle Travel. */}
                Company history, founding details and team information will be added here once confirmed by Eagle
                Travel.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[3/4]">
              <Image
                src="/images/agent.jpg"
                alt="Two people shaking hands across a desk"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="py-20 md:py-24">
        <Container>
          <SectionHeading id="values-title" eyebrow="What guides us" title="How we work with travelers" />
          <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-primary pt-6">
                <dt className="text-lg font-semibold tracking-[-0.015em] text-foreground">{v.title}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{v.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
