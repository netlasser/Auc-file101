import type { Metadata } from 'next'
import { ShieldAlert } from 'lucide-react'
import { visaFaqs } from '@/lib/faqs'
import { ServicePage } from '@/components/sections/service-page'

export const metadata: Metadata = {
  title: 'Visa Assistance',
  description:
    'Guidance on preparing and organizing your visa application documents. Visa decisions are made only by the relevant embassy or authority.',
}

export default function VisaPage() {
  return (
    <ServicePage
      serviceId="visa"
      title="Visa assistance and document preparation"
      description="We help you understand what to prepare and organize your application file clearly. The decision on every application is made by the relevant embassy or immigration authority."
      notice={
        <div
          role="note"
          className="border-l-2 border-gold bg-gold/10 py-5 pr-5 pl-5 md:pl-6"
        >
          <div className="flex gap-4">
            <ShieldAlert
              className="mt-0.5 size-6 shrink-0 text-gold-foreground"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-foreground">Important: we cannot guarantee visa approval</p>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Eagle Travel provides preparation and organizational support only. Requirements, processing times and
                decisions are set by the embassy, consulate or authority of your destination country. Always check the
                official requirements for your case.
              </p>
            </div>
          </div>
        </div>
      }
      highlightsTitle="Support while you prepare your application"
      highlights={[
        {
          title: 'Understanding requirements',
          body: 'We point you to the official requirements for your destination and purpose of travel.',
        },
        {
          title: 'Document checklist',
          body: 'We help you check that your documents are complete and consistent before submission.',
        },
        {
          title: 'Organized application file',
          body: 'Your documents arranged clearly, following the official order where one is given.',
        },
        {
          title: 'Appointment guidance',
          body: 'General guidance on how appointments and submissions work for your destination.',
        },
        {
          title: 'Travel planning together',
          body: 'Flights and accommodation discussed alongside your application timeline.',
        },
        {
          title: 'Students and families',
          body: 'Help organizing documents for study or family visits.',
        },
      ]}
      steps={[
        {
          title: 'Tell us about your trip',
          body: 'Share your destination, purpose of travel and planned dates.',
        },
        {
          title: 'Prepare your documents',
          body: 'We help you understand and organize what the official requirements ask for.',
        },
        {
          title: 'You submit your application',
          body: 'The embassy or authority reviews your application and makes the decision.',
        },
      ]}
      faqs={visaFaqs}
      inquiryTitle="Ask about visa assistance"
      inquiryDescription="Tell us where you are going and why. An advisor will explain how we can help you prepare."
    />
  )
}
