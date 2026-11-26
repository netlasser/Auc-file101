'use server'

import { validateInquiry, type InquiryData, type InquiryErrors } from './schema'

export type InquiryResult =
  | { status: 'received'; delivered: false }
  | { status: 'invalid'; errors: InquiryErrors }

/**
 * Prototype submission: validates on the server but does not store or forward
 * the inquiry. To go live, send `data` to a CRM, database or automation
 * (e.g. HubSpot, Neon, Zapier) here and return `delivered: true` on success.
 */
export async function submitInquiry(data: InquiryData): Promise<InquiryResult> {
  const errors = validateInquiry(data)
  if (Object.keys(errors).length > 0) return { status: 'invalid', errors }
  return { status: 'received', delivered: false }
}
