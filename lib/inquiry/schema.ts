import { isServiceId, serviceById, type ServiceId } from '../services'

export type InquiryData = {
  /** Primary service (first selected). Kept for backward compatibility. */
  service: ServiceId | ''
  /** Every service selected in the trip-brief wizard. Empty in single-service forms. */
  services: ServiceId[]
  fullName: string
  countryCode: string
  phone: string
  email: string
  destination: string
  travelers: string
  notes: string
  // Flights
  departureCity: string
  departureDate: string
  tripType: 'return' | 'one-way'
  returnDate: string
  travelClass: string
  // Visa
  visaPurpose: string
  travelPeriod: string
  // Tours
  tourDuration: string
  interests: string
  // Hotels
  checkIn: string
  checkOut: string
  accommodation: string
  // Car rental
  pickupLocation: string
  pickupDate: string
  dropoffDate: string
  vehicle: string
}

export type InquiryField = keyof InquiryData
export type InquiryErrors = Partial<Record<InquiryField, string>>

export const emptyInquiry: InquiryData = {
  service: '',
  services: [],
  fullName: '',
  countryCode: '+251',
  phone: '',
  email: '',
  destination: '',
  travelers: '1',
  notes: '',
  departureCity: 'Addis Ababa',
  departureDate: '',
  tripType: 'return',
  returnDate: '',
  travelClass: 'Economy',
  visaPurpose: '',
  travelPeriod: '',
  tourDuration: '',
  interests: '',
  checkIn: '',
  checkOut: '',
  accommodation: '',
  pickupLocation: '',
  pickupDate: '',
  dropoffDate: '',
  vehicle: '',
}

export const countryCodes = [
  { code: '+251', label: 'Ethiopia (+251)' },
  { code: '+291', label: 'Eritrea (+291)' },
  { code: '+254', label: 'Kenya (+254)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+966', label: 'Saudi Arabia (+966)' },
  { code: '+44', label: 'United Kingdom (+44)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+49', label: 'Germany (+49)' },
]

export function normalizePhone(countryCode: string, phone: string) {
  let digits = phone.replace(/[\s\-().]/g, '')
  if (digits.startsWith('+')) digits = digits.replace(/^\+\d{1,3}/, '')
  if (digits.startsWith('0')) digits = digits.slice(1)
  return { digits, full: `${countryCode}${digits}` }
}

export function validatePhone(countryCode: string, phone: string): string | undefined {
  if (!phone.trim()) return 'Enter a phone number so our team can reach you.'
  const { digits } = normalizePhone(countryCode, phone)
  if (!/^\d+$/.test(digits)) return 'Use digits only, for example 911 234 567.'
  if (countryCode === '+251') {
    if (!/^[79]\d{8}$/.test(digits)) {
      return 'Ethiopian mobile numbers have 9 digits after +251 and start with 9 or 7, e.g. 0911 234 567.'
    }
    return undefined
  }
  if (digits.length < 6 || digits.length > 14) return 'Check the number length for the selected country.'
  return undefined
}

const today = () => new Date().toISOString().slice(0, 10)

/**
 * Effective service selection: the wizard's `services` list when present,
 * otherwise the single `service` field used by the classic inquiry forms.
 */
export function selectedServices(data: Pick<InquiryData, 'service' | 'services'>): ServiceId[] {
  const fromList = (data.services ?? []).filter(isServiceId)
  if (fromList.length > 0) return fromList
  return isServiceId(data.service) ? [data.service] : []
}

export function validateInquiry(data: InquiryData): InquiryErrors {
  const errors: InquiryErrors = {}
  const required = (field: InquiryField, message: string) => {
    if (!errors[field] && !String(data[field] ?? '').trim()) errors[field] = message
  }

  const selected = selectedServices(data)
  if (selected.length === 0) errors.service = 'Choose the service you need help with.'
  if (data.fullName.trim().length < 2) errors.fullName = 'Enter your full name.'
  const phoneError = validatePhone(data.countryCode, data.phone)
  if (phoneError) errors.phone = phoneError
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address, or leave this blank.'
  }
  const travelers = Number(data.travelers)
  if (!Number.isInteger(travelers) || travelers < 1 || travelers > 99) {
    errors.travelers = 'Enter the number of travelers (1–99).'
  }

  const notPast = (field: InquiryField) => {
    const value = data[field]
    if (value && value < today() && !errors[field]) errors[field] = 'Choose a date that is today or later.'
  }
  const after = (start: InquiryField, end: InquiryField, message: string) => {
    if (data[start] && data[end] && data[end] < data[start] && !errors[end]) errors[end] = message
  }

  for (const id of selected) {
    switch (id) {
      case 'flights':
        required('departureCity', 'Enter the city you are flying from.')
        required('destination', 'Enter where you would like to fly to.')
        required('departureDate', 'Choose a departure date.')
        notPast('departureDate')
        if (data.tripType === 'return') {
          required('returnDate', 'Choose a return date, or select one-way.')
          after('departureDate', 'returnDate', 'Return date must be after the departure date.')
        }
        break
      case 'visa':
        required('destination', 'Enter the country you plan to visit.')
        required('visaPurpose', 'Select the purpose of your travel.')
        break
      case 'tours':
        required('destination', 'Enter a destination or the type of tour you are interested in.')
        break
      case 'hotels':
        required('destination', 'Enter the city or area for your stay.')
        required('checkIn', 'Choose a check-in date.')
        required('checkOut', 'Choose a check-out date.')
        notPast('checkIn')
        after('checkIn', 'checkOut', 'Check-out must be after check-in.')
        break
      case 'car-rental':
        required('pickupLocation', 'Enter the pickup city or location.')
        required('pickupDate', 'Choose a pickup date.')
        required('dropoffDate', 'Choose a return date.')
        notPast('pickupDate')
        after('pickupDate', 'dropoffDate', 'Return date must be after the pickup date.')
        break
    }
  }

  return errors
}

/** Plain-language summary used for WhatsApp handoff and future CRM notes. */
export function summarizeInquiry(data: InquiryData) {
  const lines: string[] = ['Hello Eagle Travel, I would like to make an inquiry.']
  const add = (label: string, value?: string) => {
    if (value && value.trim()) lines.push(`${label}: ${value.trim()}`)
  }
  add('Name', data.fullName)

  const selected = selectedServices(data)
  if (selected.length === 1) {
    add('Service', serviceById(selected[0]).inquiryLabel)
  } else if (selected.length > 1) {
    add('Services', selected.map((id) => serviceById(id).inquiryLabel).join(', '))
  }

  for (const id of selected) {
    switch (id) {
      case 'flights':
        add('From', data.departureCity)
        add('To', data.destination)
        add('Trip', data.tripType === 'return' ? 'Return' : 'One-way')
        add('Departure', data.departureDate)
        if (data.tripType === 'return') add('Return', data.returnDate)
        add('Class', data.travelClass)
        break
      case 'visa':
        add('Destination country', data.destination)
        add('Purpose', data.visaPurpose)
        add('Planned travel period', data.travelPeriod)
        break
      case 'tours':
        add('Destination', data.destination)
        add('Preferred duration', data.tourDuration)
        add('Travel period', data.travelPeriod)
        add('Interests', data.interests)
        break
      case 'hotels':
        add('Destination', data.destination)
        add('Check-in', data.checkIn)
        add('Check-out', data.checkOut)
        add('Preferences', data.accommodation)
        break
      case 'car-rental':
        add('Pickup location', data.pickupLocation)
        add('Pickup date', data.pickupDate)
        add('Return date', data.dropoffDate)
        add('Vehicle preference', data.vehicle)
        break
    }
  }

  if (selected.length === 0) add('Destination', data.destination)
  const travelersLabel = selected.length === 1 && selected[0] === 'hotels' ? 'Guests' : 'Travelers'
  add(travelersLabel, data.travelers)
  add('Notes', data.notes)
  return lines.join('\n')
}
