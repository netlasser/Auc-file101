import type { ServiceId } from './services'

/**
 * Sample destinations for demonstration only. Replace with the destinations
 * and services Eagle Travel confirms it supports.
 */
export type Destination = {
  slug: string
  name: string
  country: string
  image: string
  imageAlt: string
  description: string
  services: ServiceId[]
}

export const destinations: Destination[] = [
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    image: '/images/dubai.jpg',
    imageAlt: 'Dubai skyline with the Burj Khalifa at sunset',
    description: 'A frequent choice for business trips, shopping and family holidays, with short flight times from Addis Ababa.',
    services: ['flights', 'hotels', 'tours'],
  },
  {
    slug: 'istanbul',
    name: 'Istanbul',
    country: 'Türkiye',
    image: '/images/istanbul.jpg',
    imageAlt: 'Galata Tower rising above Istanbul rooftops in evening light',
    description: 'History, food and markets across two continents. Popular for leisure, study and trade visits.',
    services: ['flights', 'hotels', 'tours'],
  },
  {
    slug: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    image: '/images/nairobi.jpg',
    imageAlt: 'Nairobi city skyline in warm afternoon haze',
    description: 'A regional business hub and gateway to East African safaris and national parks.',
    services: ['flights', 'hotels', 'tours', 'car-rental'],
  },
  {
    slug: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    image: '/images/cairo.jpg',
    imageAlt: 'Historic mosques and minarets of Cairo seen from the Citadel',
    description: 'Ancient monuments, Nile cruises and a vibrant city for culture-focused travelers.',
    services: ['flights', 'hotels', 'tours'],
  },
  {
    slug: 'london',
    name: 'London',
    country: 'United Kingdom',
    image: '/images/london.jpg',
    imageAlt: 'London street view with landmark architecture',
    description: 'A major destination for students, family visits and conferences.',
    services: ['flights', 'visa', 'hotels'],
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    image: '/images/paris.jpg',
    imageAlt: 'The Eiffel Tower above Paris rooftops',
    description: 'Art, architecture and Schengen-area travel for holidays and study programs.',
    services: ['flights', 'visa', 'hotels', 'tours'],
  },
]
