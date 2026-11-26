import type { LucideIcon } from 'lucide-react'
import { Car, BedDouble, FileCheck2, Map, Plane } from 'lucide-react'

export type ServiceId = 'flights' | 'visa' | 'tours' | 'hotels' | 'car-rental'

export type Service = {
  id: ServiceId
  label: string
  /** Customer-friendly label used in the trip-brief wizard and WhatsApp hand-off. */
  choiceLabel: string
  inquiryLabel: string
  href: string
  icon: LucideIcon
  image: string
  imageAlt: string
  summary: string
}

export const services: Service[] = [
  {
    id: 'flights',
    label: 'Flight Tickets',
    choiceLabel: 'Flights',
    inquiryLabel: 'Flight tickets',
    href: '/flights',
    icon: Plane,
    image: '/images/hero.jpg',
    imageAlt: 'View of an aircraft wing above the clouds at sunrise',
    summary:
      'Tell us where and when you need to fly. Our team searches available options and talks you through routes, timings and fares.',
  },
  {
    id: 'visa',
    label: 'Visa Assistance',
    choiceLabel: 'Visa assistance',
    inquiryLabel: 'Visa assistance',
    href: '/visa',
    icon: FileCheck2,
    image: '/images/travel.jpg',
    imageAlt: 'Travel map with a notebook, pencil and camera laid out for trip preparation',
    summary:
      'Guidance on preparing and organizing your application documents. Decisions are always made by the relevant embassy or authority.',
  },
  {
    id: 'tours',
    label: 'Tour Packages',
    choiceLabel: 'Tours',
    inquiryLabel: 'Tour packages',
    href: '/tours',
    icon: Map,
    image: '/images/safari.jpg',
    imageAlt: 'Safari vehicle crossing the savanna at sunset',
    summary:
      'Organized travel experiences for families, groups and individuals, planned around your dates, budget and interests.',
  },
  {
    id: 'hotels',
    label: 'Hotel Reservations',
    choiceLabel: 'Hotels',
    inquiryLabel: 'Hotel reservations',
    href: '/hotels',
    icon: BedDouble,
    image: '/images/hotel.jpg',
    imageAlt: 'Hotel terrace with poolside loungers overlooking the sea',
    summary:
      'Accommodation suited to your trip, whether you need a business hotel near meetings or a family-friendly stay.',
  },
  {
    id: 'car-rental',
    label: 'Car Rental',
    choiceLabel: 'Car rental',
    inquiryLabel: 'Car rental',
    href: '/car-rental',
    icon: Car,
    image: '/images/road.jpg',
    imageAlt: 'A van driving along an open desert road between red rock formations',
    summary:
      'Vehicle arrangements at your destination, where available. Share your pickup location and dates and we will check options.',
  },
]

export const serviceById = (id: ServiceId) => services.find((s) => s.id === id)!

export function isServiceId(value: unknown): value is ServiceId {
  return typeof value === 'string' && services.some((s) => s.id === value)
}
