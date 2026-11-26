import type { Metadata } from 'next'
import { LegalPage } from '@/components/sections/legal-page'

export const metadata: Metadata = { title: 'Terms and Conditions' }

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      sections={[
        { heading: 'Inquiries are not bookings', body: 'Submitting a form or message on this website is a request for assistance. No booking, reservation or ticket is confirmed until agreed directly with our team.' },
        { heading: 'Prices and availability', body: 'Prices and availability are provided by our team at the time of your inquiry and may change until a booking is confirmed.' },
        { heading: 'Visa assistance', body: 'We provide preparation and organizational support only. Visa decisions are made solely by the relevant embassy, consulate or authority, and approval cannot be guaranteed.' },
        { heading: 'Third-party services', body: 'Flights, hotels, tours and vehicles are provided by third parties whose own terms apply.' },
      ]}
    />
  )
}
