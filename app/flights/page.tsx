import type { Metadata } from 'next'
import { ServicePage } from '@/components/sections/service-page'

export const metadata: Metadata = {
  title: 'Flight Tickets',
  description: 'Send a flight inquiry to Eagle Travel. Our team checks available routes and fares and talks you through your options before booking.',
}

export default function FlightsPage() {
  return (
    <ServicePage
      serviceId="flights"
      title="Flight tickets, arranged with personal help"
      description="Tell us where and when you need to fly. We look at available routes and fares and explain the options so you can choose with confidence."
      highlightsTitle="Help with every part of your flight"
      highlights={[
        { title: 'Route options', body: 'Direct and connecting options compared, with connection times explained clearly.' },
        { title: 'Return and one-way trips', body: 'Fixed or flexible dates, for one traveler or a large group.' },
        { title: 'Student and family travel', body: 'Baggage, seating and timing considered for longer or more complex trips.' },
        { title: 'Business travel', body: 'Schedules that fit your meetings, with changes discussed in advance.' },
        { title: 'Clear fare conditions', body: 'We explain baggage, change and cancellation conditions before you decide.' },
        { title: 'Support after booking', body: 'Contact our team if your plans change and we will review your options.' },
      ]}
      steps={[
        { title: 'Send your trip details', body: 'Share your route, dates and number of travelers using the form or WhatsApp.' },
        { title: 'Review your options', body: 'An advisor contacts you with available flights, fares and conditions.' },
        { title: 'Confirm with our team', body: 'Once you choose, we explain payment and ticketing directly with you.' },
      ]}
      inquiryTitle="Request flight options"
      inquiryDescription="Share your route and dates. We will contact you with available options — no payment is taken on this website."
    />
  )
}
