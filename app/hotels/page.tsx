import type { Metadata } from 'next'
import { ServicePage } from '@/components/sections/service-page'

export const metadata: Metadata = {
  title: 'Hotel Reservations',
  description: 'Hotel and accommodation inquiries for business, family and holiday trips, with personal support from Eagle Travel.',
}

export default function HotelsPage() {
  return (
    <ServicePage
      serviceId="hotels"
      title="Hotel reservations that suit your trip"
      description="Whether you need a business hotel near your meetings or a family-friendly stay, tell us your dates and preferences and we will check suitable options."
      highlightsTitle="Accommodation matched to your needs"
      highlights={[
        { title: 'Business stays', body: 'Hotels near meeting venues and conference centers.' },
        { title: 'Family rooms', body: 'Connecting or larger rooms checked for families and groups.' },
        { title: 'Holiday resorts', body: 'Beach and resort accommodation for leisure trips.' },
        { title: 'Student arrivals', body: 'Short stays for your first nights while you settle in.' },
        { title: 'Combined with flights', body: 'Hotel dates aligned with your flight times.' },
        { title: 'Clear conditions', body: 'Cancellation and payment conditions explained before you confirm.' },
      ]}
      steps={[
        { title: 'Send your stay details', body: 'City, dates, number of guests and any preferences.' },
        { title: 'Compare options', body: 'An advisor shares suitable hotels with prices and conditions.' },
        { title: 'Confirm your stay', body: 'Choose your hotel and confirm the reservation with our team.' },
      ]}
      inquiryTitle="Request hotel options"
      inquiryDescription="Tell us where and when you need to stay. We will come back with suitable options."
    />
  )
}
