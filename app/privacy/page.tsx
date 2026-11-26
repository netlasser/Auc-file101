import type { Metadata } from 'next'
import { LegalPage } from '@/components/sections/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: 'Information you share', body: 'When you send an inquiry we ask for your name, phone number, optional email address and the details of your trip.' },
        { heading: 'How we use it', body: 'We use your information only to respond to your inquiry and help arrange the travel services you ask about.' },
        { heading: 'Sharing', body: 'Where needed to arrange your trip, relevant details may be shared with airlines, hotels, tour operators or transport providers.' },
        { heading: 'Your choices', body: 'You can ask us to update or delete the information you have shared by contacting our office.' },
      ]}
    />
  )
}
