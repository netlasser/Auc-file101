'use client'

import { usePathname } from 'next/navigation'
import { services } from '@/lib/services'
import { buildWhatsAppUrl, serviceWhatsAppMessage } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/brand/whatsapp-icon'

export function FloatingWhatsApp() {
  const pathname = usePathname()
  const service = services.find((s) => pathname.startsWith(s.href))
  const href = buildWhatsAppUrl(serviceWhatsAppMessage(service?.inquiryLabel))

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/15 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">Chat with Eagle Travel on WhatsApp (opens in a new tab)</span>
    </a>
  )
}
