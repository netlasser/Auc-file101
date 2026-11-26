import Image from 'next/image'
import Link from 'next/link'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { Container } from './shared'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-primary">
      <Image
        src="/images/resort.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div aria-hidden className="absolute inset-0 bg-primary/75" />
      <Container className="relative grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-gold">Next step</p>
          <h2
            id="final-cta-title"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white md:text-[2.75rem] md:leading-[1.1]"
          >
            Where are you planning to go next?
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
            Add your destination to a trip brief — we reply with options or questions, on the channel you chose.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Link
            href="/plan"
            className="inline-flex h-12 items-center justify-center rounded-md bg-gold px-7 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your trip brief
          </Link>
          <WhatsAppButton
            message="Hello Eagle Travel, I would like help planning a trip."
            variant="light"
            size="lg"
          />
        </div>
      </Container>
    </section>
  )
}
