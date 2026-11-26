import { siteConfig } from './site-config'
import { serviceById } from './services'
import { selectedServices, type InquiryData } from './inquiry/schema'

export function buildWhatsAppUrl(message: string) {
  const text = encodeURIComponent(message)
  // Without a verified number, wa.me opens WhatsApp with the message ready and lets the user choose the contact.
  return siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`
}

export function serviceWhatsAppMessage(serviceLabel?: string, destination?: string) {
  const parts = ['Hello Eagle Travel, I would like help with']
  parts.push(serviceLabel ? serviceLabel.toLowerCase() : 'planning a trip')
  if (destination) parts.push(`to ${destination}`)
  return `${parts.join(' ')}.`
}

/**
 * Plain-language trip brief for the WhatsApp hand-off. Carries only the
 * booking-relevant fields — never passport, ID or payment details.
 */
export function buildTripBriefMessage(data: InquiryData): string {
  const lines: string[] = ['Hello Eagle Travel. I would like help with this trip.', '']
  const add = (label: string, value?: string) => {
    if (value && value.trim()) lines.push(`${label}: ${value.trim()}`)
  }

  const selected = selectedServices(data)
  if (selected.length > 1) {
    add('Service', selected.map((id) => serviceById(id).choiceLabel).join(', '))
  } else if (selected.length === 1) {
    add('Service', serviceById(selected[0]).choiceLabel)
  }

  for (const id of selected) {
    switch (id) {
      case 'flights':
        add('From', data.departureCity)
        add('To', data.destination)
        if (data.departureDate) {
          add(
            'Travel period',
            data.tripType === 'return' && data.returnDate
              ? `${data.departureDate} – ${data.returnDate}`
              : `${data.departureDate} (one-way)`,
          )
        }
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
        add('Location', data.destination)
        add('Check-in', data.checkIn)
        add('Check-out', data.checkOut)
        add('Accommodation needs', data.accommodation)
        break
      case 'car-rental':
        add('Pickup', data.pickupLocation)
        add('Pickup date', data.pickupDate)
        add('Return date', data.dropoffDate)
        add('Vehicle preference', data.vehicle)
        break
    }
  }

  const travelersLabel = selected.length === 1 && selected[0] === 'hotels' ? 'Guests' : 'Travelers'
  add(travelersLabel, data.travelers)
  add('Additional needs', data.notes)

  lines.push('')
  add('My name is', data.fullName)
  add('My phone number is', `${data.countryCode} ${data.phone}`)
  add('My email', data.email)
  return lines.join('\n')
}
