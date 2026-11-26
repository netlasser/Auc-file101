export type Guide = {
  slug: string
  title: string
  category: string
  excerpt: string
  image: string
  imageAlt: string
  readMinutes: number
  sections: { heading: string; body?: string; items?: string[] }[]
}

export const guides: Guide[] = [
  {
    slug: 'international-travel-checklist',
    title: 'Your international travel preparation checklist',
    category: 'Preparation',
    excerpt: 'The documents, money and packing essentials to sort out in the weeks before you fly.',
    image: '/images/travel.jpg',
    imageAlt: 'Map, notebook and camera laid out while planning a trip',
    readMinutes: 5,
    sections: [
      {
        heading: 'Six to eight weeks before',
        items: [
          'Check that your passport is valid. Many countries expect at least six months of validity beyond your travel dates, so confirm the rule for your destination.',
          'Confirm whether you need a visa and how long the official process takes. Start early if documents need translation or certification.',
          'Ask about any health requirements, such as vaccination certificates, from official health or embassy sources.',
        ],
      },
      {
        heading: 'Two to three weeks before',
        items: [
          'Make copies of your passport, visa, tickets and hotel details. Keep a digital copy you can access offline.',
          'Plan how you will pay abroad. Carry more than one option and check card acceptance at your destination.',
          'Share your itinerary with a family member.',
        ],
      },
      {
        heading: 'The day before',
        items: [
          'Reconfirm your flight time and airport terminal.',
          'Check your airline’s baggage allowance and weigh your bags.',
          'Keep travel documents and essential medication in your hand luggage.',
        ],
      },
    ],
  },
  {
    slug: 'student-travel-preparation',
    title: 'Travelling abroad for study: what to prepare',
    category: 'Students',
    excerpt: 'A practical guide for students heading to universities and programs outside Ethiopia.',
    image: '/images/students.jpg',
    imageAlt: 'Graduates throwing their caps in the air at sunset',
    readMinutes: 6,
    sections: [
      {
        heading: 'Start with your admission documents',
        body: 'Your offer or admission letter is usually the starting point for a student visa application. Keep the original and several copies, and check whether your destination requires proof of enrollment, accommodation or financial support.',
      },
      {
        heading: 'Plan your arrival',
        items: [
          'Check your university’s recommended arrival window and orientation dates before choosing a flight.',
          'Look at baggage allowances early. Students often travel with more luggage than usual.',
          'Arrange your first few nights of accommodation before departure.',
        ],
      },
      {
        heading: 'Keep important records together',
        items: [
          'Academic certificates and transcripts',
          'Admission letter and any scholarship documents',
          'Proof of accommodation',
          'Contact details for your university’s international student office',
        ],
      },
    ],
  },
  {
    slug: 'visa-document-preparation',
    title: 'Preparing your visa application documents',
    category: 'Visa',
    excerpt: 'How to organize a complete, well-presented application file — and what we can and cannot do for you.',
    image: '/images/passport.jpg',
    imageAlt: 'Traveler waiting in an airport lounge as a plane takes off',
    readMinutes: 4,
    sections: [
      {
        heading: 'Always rely on official requirements',
        body: 'Visa requirements change and differ by nationality, destination and purpose of travel. Always check the current list published by the embassy, consulate or official visa center. Eagle Travel can help you organize your documents, but the final decision always rests with the issuing authority.',
      },
      {
        heading: 'Documents commonly requested',
        body: 'The following are often requested, but they are not a substitute for the official list for your destination:',
        items: [
          'A valid passport and copies of previous visas',
          'Completed application form',
          'Recent passport photographs to the specified size',
          'Travel itinerary and accommodation details',
          'Evidence of purpose, such as an invitation letter, admission letter or employment letter',
          'Financial documents such as bank statements',
        ],
      },
      {
        heading: 'Tips for a well-organized file',
        items: [
          'Follow the order of the official checklist.',
          'Make sure names and dates match across every document.',
          'Submit clear, legible copies and keep a full copy for yourself.',
        ],
      },
    ],
  },
  {
    slug: 'family-travel-advice',
    title: 'Making family trips easier',
    category: 'Families',
    excerpt: 'Planning flights, rooms and days out when you are travelling with children or several generations.',
    image: '/images/family.jpg',
    imageAlt: 'A large family holding hands on a beach at sunset',
    readMinutes: 4,
    sections: [
      {
        heading: 'Choose flights that work for everyone',
        items: [
          'Shorter connections are often worth more than a small saving for families with young children.',
          'Ask about seating together and any infant or child arrangements when you inquire.',
        ],
      },
      {
        heading: 'Plan rooms early',
        body: 'Family rooms and connecting rooms can be limited. Share the number of adults and children, and the ages of the children, when you ask about hotels so suitable options can be checked.',
      },
      {
        heading: 'Documents for children',
        body: 'Each child usually needs their own passport. Some destinations ask for additional documents when a child travels with only one parent — check the official requirements well in advance.',
      },
    ],
  },
]
