import type { ReactNode } from 'react'
import { serviceById, type ServiceId } from '@/lib/services'
import type { Faq } from '@/lib/faqs'
import { serviceWhatsAppMessage } from '@/lib/whatsapp'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { Container, FaqList, PageHero, PrimaryLink, SectionHeading, Steps } from './shared'
import { InquirySection } from './inquiry-section'
import { FinalCta } from './final-cta'

type Props = {
  serviceId: ServiceId
  title: string
  description: string
  highlightsTitle: string
  highlights: { title: string; body: string }[]
  steps: { title: string; body: string }[]
  faqs?: Faq[]
  notice?: ReactNode
  inquiryTitle: string
  inquiryDescription: string
}

export function ServicePage(p: Props) {
  const service = serviceById(p.serviceId)
  const whatsapp = serviceWhatsAppMessage(service.inquiryLabel)
  return (
    <>
      <PageHero
        eyebrow={service.label}
        title={p.title}
        description={p.description}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <PrimaryLink href="#inquiry">Send an inquiry</PrimaryLink>
        <WhatsAppButton message={whatsapp} variant="outline" size="lg" />
      </PageHero>

      {p.notice && (
        <Container className="pt-12">
          {p.notice}
        </Container>
      )}

      <section aria-labelledby="highlights-title" className="py-20 md:py-24">
        <Container>
          <SectionHeading id="highlights-title" eyebrow="How we help" title={p.highlightsTitle} />
          {/* Editorial two-column list with hairline rules — no cards */}
          <ul className="mt-12 grid gap-x-14 gap-y-0 md:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h.title} className="border-t border-foreground/12 py-6">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">{h.title}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">{h.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="steps-title" className="border-t border-border bg-surface py-20 md:py-24">
        <Container>
          <SectionHeading
            id="steps-title"
            eyebrow="The process"
            title="What happens after you inquire"
            className="mb-12"
          />
          <Steps steps={p.steps} />
        </Container>
      </section>

      <InquirySection
        service={p.serviceId}
        title={p.inquiryTitle}
        description={p.inquiryDescription}
        whatsappMessage={whatsapp}
      />

      {p.faqs && (
        <section aria-labelledby="service-faq-title" className="py-20 md:py-24">
          <Container className="max-w-3xl">
            <SectionHeading id="service-faq-title" eyebrow="FAQ" title="Common questions" className="mb-8" />
            <FaqList faqs={p.faqs} />
          </Container>
        </section>
      )}

      <FinalCta />
    </>
  )
}
