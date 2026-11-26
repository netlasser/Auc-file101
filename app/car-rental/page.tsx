import type { Metadata } from 'next'
import { ServicePage } from '@/components/sections/service-page'

export const metadata: Metadata = {
  title: 'Car Rental',
  description: 'Car rental and transport inquiries at your destination, where available, arranged with help from Eagle Travel.',
}

export default function CarRentalPage() {
  return (
    <ServicePage
      serviceId="car-rental"
      title="Car rental and transport at your destination"
      description="Share your pickup location and dates and we will check which vehicles and transport options are available for your trip."
      highlightsTitle="Getting around, arranged in advance"
      highlights={[
        { title: 'Airport pickups', body: 'Arrange a vehicle ready for your arrival, where available.' },
        { title: 'Self-drive options', body: 'Compact cars, sedans and SUVs depending on the destination.' },
        { title: 'Vehicles with a driver', body: 'Ask about driver options for business or family trips.' },
        { title: 'Group transport', body: 'Larger vehicles for families and groups travelling together.' },
        { title: 'Matched to your itinerary', body: 'Pickup and return times aligned with flights and hotels.' },
        { title: 'Clear requirements', body: 'We explain licence, deposit and insurance requirements before you confirm.' },
      ]}
      steps={[
        { title: 'Share your plans', body: 'Pickup location, dates and the type of vehicle you need.' },
        { title: 'Check availability', body: 'We confirm what is available and explain the conditions.' },
        { title: 'Confirm your vehicle', body: 'Choose an option and confirm the arrangement with our team.' },
      ]}
      inquiryTitle="Ask about car rental"
      inquiryDescription="Availability varies by destination. Send your details and we will check the options for you."
    />
  )
}
