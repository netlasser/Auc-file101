import Link from 'next/link'
import type { ServiceId } from '@/lib/services'
import type { InquiryData } from '@/lib/inquiry/schema'
import { InquiryForm } from '@/components/inquiry/inquiry-form'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { Container, SectionHeading } from './shared'

type Props = {
  title: string
  description: string
  service?: ServiceId
  initial?: Partial<InquiryData>
  whatsappMessage: string
}

const points = [
  {
    title: 'A real person reviews it',
    body: 'Your request goes to a travel advisor, not an automated booking system.',
  },
  {
    title: 'We discuss options with you',
    body: 'We come back with suitable options and answer your questions before anything is booked.',
  },
  {
    title: 'Nothing is charged online',
    body: 'Prices and availability are confirmed with you directly.',
  },
]

export function InquirySection({ title, description, service, initial, whatsappMessage }: Props) {
  return (
    <section id="inquiry" aria-labelledby="inquiry-title" className="border-t border-border py-20 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="inquiry-title" eyebrow="Inquiry" title={title} description={description} />
          <ol className="mt-10 border-t border-foreground/12">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-5 border-b border-foreground/12 py-5">
                <span className="text-sm font-semibold text-brand-blue tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-semibold text-foreground">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton message={whatsappMessage} />
            <p className="text-sm text-muted-foreground">Prefer to chat? Message our team with your trip details.</p>
          </div>
          {service && (
            <Link
              href={`/plan?service=${service}`}
              className="mt-5 inline-flex text-sm font-semibold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Open the full trip brief →
            </Link>
          )}
        </div>
        <div className="border border-border bg-background p-5 shadow-[0_1px_0_rgba(20,26,46,0.04)] md:p-8 lg:col-span-7">
          <InquiryForm service={service} lockService={Boolean(service)} initial={initial} />
        </div>
      </Container>
    </section>
  )
}
