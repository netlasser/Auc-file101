/**
 * Central business details. Contact lines are live; address and opening hours
 * remain `null` until Eagle Travel confirms them (render as PLACEHOLDER).
 */
export const siteConfig = {
  name: 'Eagle Travel and Tour',
  shortName: 'Eagle Travel',
  description:
    'Eagle Travel and Tour helps students, families, business travelers and tourists organize flights, visa assistance, tours, hotels and car rental with personal support.',
  /** International format without "+" or spaces, e.g. "2519XXXXXXXX". */
  whatsappNumber: '251116359777' as string | null,
  phone: '+251 116 359 777' as string | null,
  email: 'eagletrvladdis@gmail.com' as string | null,
  office: {
    city: 'Addis Ababa',
    address: null as string | null,
    hours: null as string | null,
  },
  offices: [
    {
      city: 'Addis Ababa',
      country: 'Ethiopia',
      email: 'eagletrvladdis@gmail.com',
      phone: '+251 116 359 777',
      primary: true,
    },
    {
      city: 'Asmara',
      country: 'Eritrea',
      email: 'eagletrvl@gmail.com',
      phone: '+291 1 110 365',
      primary: false,
    },
    {
      city: 'Kampala',
      country: 'Uganda',
      email: 'eagletrvlkampala@gmail.com',
      phone: '+256 740 345 683',
      primary: false,
    },
  ] as const,
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    telegram: null as string | null,
    tiktok: null as string | null,
  },
} as const

export const PLACEHOLDER = 'To be confirmed'
