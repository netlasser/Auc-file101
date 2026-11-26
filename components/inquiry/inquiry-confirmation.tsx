'use client'

import { useEffect, useRef } from 'react'
import { CircleCheck, TriangleAlert } from 'lucide-react'
import type { InquiryData } from '@/lib/inquiry/schema'
import { normalizePhone } from '@/lib/inquiry/schema'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'

type Props = { data: InquiryData; summary: string; onReset: () => void }

export function InquiryConfirmation({ data, summary, onReset }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => headingRef.current?.focus(), [])
  const firstName = data.fullName.trim().split(/\s+/)[0]

  return (
    <div className="flex flex-col gap-5" role="status">
      <div className="flex items-start gap-3">
        <CircleCheck className="mt-0.5 size-7 shrink-0 text-whatsapp" strokeWidth={1.75} aria-hidden="true" />
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="text-xl font-bold text-foreground outline-none">
            Thank you, {firstName}. Your inquiry is ready.
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            This is an inquiry, not a confirmed booking. No ticket, reservation or visa has been issued.
          </p>
        </div>
      </div>

      <div className="flex gap-3 rounded-md border border-gold/60 bg-gold/10 p-4 text-sm text-foreground">
        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-gold-foreground" strokeWidth={1.75} aria-hidden="true" />
        <p>
          <strong className="font-semibold">Prototype notice:</strong> website inquiries are not yet connected to the Eagle
          Travel team, so your details have not been sent or stored. To reach an advisor now, send this inquiry on WhatsApp.
        </p>
      </div>

      <div className="rounded-md border border-border bg-surface p-4">
        <p className="text-sm font-semibold text-muted-foreground">Inquiry summary</p>
        <pre className="mt-2 font-sans text-sm leading-relaxed whitespace-pre-wrap text-foreground">
          {summary.split('\n').slice(1).join('\n')}
          {`\nPhone: ${normalizePhone(data.countryCode, data.phone).full}`}
          {data.email ? `\nEmail: ${data.email}` : ''}
        </pre>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton message={summary} label="Send this inquiry on WhatsApp" size="lg" />
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-12 items-center justify-center rounded-md border border-border px-5 text-sm font-semibold hover:bg-surface"
        >
          Start a new inquiry
        </button>
      </div>
    </div>
  )
}
