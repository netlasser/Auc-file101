import type { Metadata } from 'next'
import { ServicePage } from '@/components/sections/service-page'

export const metadata: Metadata = {
  title: 'Tour Packages',
  description: 'Organized tours for families, groups and individuals, planned around your dates, budget and interests by Eagle Travel.',
}

export default function ToursPage() {
  return (
    <ServicePage
      serviceId="tours"
      title="Tours planned around the way you like to travel"
      description="From safaris and city breaks to family holidays, we help you put together a tour that suits your dates, budget and interests."
      highlightsTitle="Tours for every kind of traveler"
      highlights={[
        { title: 'Family holidays', body: 'Comfortable pacing, family-friendly stays and activities for all ages.' },
        { title: 'Group travel', body: 'Coordinated arrangements for friends, communities and organizations.' },
        { title: 'Safaris and nature', body: 'Wildlife and national park experiences across East Africa, where available.' },
        { title: 'City breaks', body: 'Short trips combining flights, hotels and sightseeing.' },
        { title: 'Religious and heritage travel', body: 'Trips planned around important sites and dates.' },
        { title: 'Flexible planning', body: 'Adjust the length, pace and type of accommodation to suit you.' },
      ]}
      steps={[
        { title: 'Share your idea', body: 'Tell us where you would like to go, when, and who is travelling.' },
        { title: 'Receive a proposal', body: 'We suggest an itinerary and explain what is included and the price.' },
        { title: 'Refine and confirm', body: 'Adjust the plan with your advisor before confirming.' },
      ]}
      inquiryTitle="Ask about a tour"
      inquiryDescription="Share a destination or type of trip and we will suggest options that suit you."
    />
  )
}
