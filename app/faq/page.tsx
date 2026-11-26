import type { Metadata } from 'next'
import { generalFaqs, visaFaqs } from '@/lib/faqs'
import { Container, Eyebrow, FaqList } from '@/components/sections/shared'
import { FinalCta } from '@/components/sections/final-cta'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about inquiries, bookings and visa assistance at Eagle Travel and Tour.',
}

export default function FaqPage() {
  return (
    <>
      <Container className="max-w-3xl py-14 md:py-20">
        <Eyebrow>FAQ</Eyebrow>
        <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] md:text-5xl md:leading-[1.08]">
          Frequently asked questions
        </h1>
        <h2 className="mt-14 text-xl font-semibold tracking-[-0.015em]">Inquiries and bookings</h2>
        <FaqList faqs={generalFaqs} className="mt-5" />
        <h2 className="mt-14 text-xl font-semibold tracking-[-0.015em]">Visa assistance</h2>
        <FaqList faqs={visaFaqs} className="mt-5" />
      </Container>
      <FinalCta />
    </>
  )
}
