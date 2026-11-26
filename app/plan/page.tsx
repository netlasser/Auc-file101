import type { Metadata } from 'next'
import { TripBrief } from '@/components/inquiry/trip-brief'
import { Container, Eyebrow } from '@/components/sections/shared'

export const metadata: Metadata = {
  title: 'Build Your Trip Plan',
  description:
    'Build a trip brief for flights, visa assistance, tours, hotels and car rental from Ethiopia. Review the details before continuing with Eagle Travel and Tour.',
}

export default function PlanPage() {
  return (
    <>
      <section className="border-b border-border">
        <Container className="max-w-5xl py-12 md:py-16">
          <Eyebrow>TRIP PLANNING</Eyebrow>
          <h1 className="mt-4 max-w-2xl text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-foreground md:text-5xl md:leading-[1.08]">
            Build your trip plan
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Add the details you know. We will organize the request so you can review it before continuing.
          </p>
        </Container>
      </section>

      <section aria-label="Trip brief" className="py-10 md:py-14">
        <Container className="max-w-5xl">
          <TripBrief />
        </Container>
      </section>
    </>
  )
}
