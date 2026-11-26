# PRD: Travel and Tour Digital Platform (Ethiopian Market)

**Feature Name:** Eagle Travel and Tour Platform — Ethiopian & Regional Horn Market  
**Target Users:** Retail Travelers (B2C: Domestic, Diaspora, Inbound Tourists) & Corporate Accounts (B2B: NGOs, Embassies, Companies, Tour Operators)  
**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Base UI (`base-nova`), Server Actions  
**Document Status:** v1.0 Draft | Reference: `docs/prd-travel-and-tour-ethiopia.md`

---

## 1. Problem Statement & Success Metrics

### Problem Statement
Travel booking in Ethiopia and the Horn of Africa remains heavily friction-laden:
1. **Manual Offline Workflows:** Over 85% of travel bookings in Addis Ababa rely on in-person agency visits, phone calls, or unorganized Telegram/WhatsApp chats.
2. **Dual Currency & Regulatory Friction:** Strict National Bank of Ethiopia (NBE) FX rules create divergence between local ETB pricing (for residents) and USD/EUR pricing (for diaspora/foreign nationals). Existing international OTAs do not accommodate local payment systems (Telebirr, CBE Birr) or local routing nuances.
3. **B2B Procurement Latency:** Corporate clients, embassies, and NGOs experience prolonged quote-turnaround times, lack formal digital intake for corporate travel policies, and need tax-compliant invoicing (TIN/withholding tax reconciliation).
4. **Regional Disconnect:** Cross-border corridors between Addis Ababa, Asmara, and Kampala lack unified inquiry and ticketing points of contact.

### Success Metrics
| Metric | Baseline | Target (v1 Post-Launch) | Measurement Method |
| :--- | :--- | :--- | :--- |
| **Inquiry Conversion Rate** | ~3% (traffic to lead) | **≥ 12%** of unique visitors submit an inquiry | Plausible/Vercel Analytics + form submission events |
| **Inquiry Lead Turnaround** | > 4 hours | **< 30 minutes** during working hours (EAT) | CRM / WhatsApp dispatch timestamp delta |
| **Phone Validation Pass Rate** | N/A (unvalidated) | **≥ 95%** valid Ethiopian (+251) & regional numbers | Client/server regex validation telemetry |
| **B2B Corporate Inquiries** | Manual walk-ins | **≥ 25 qualified B2B leads/month** | Filtered `clientType === 'b2b'` submissions |
| **Mobile Web Performance** | Variable | **LCP < 1.8s, CLS < 0.05** on 3G/4G | Lighthouse mobile throttled profile |

---

## 2. User Stories & Acceptance Criteria

### US-1: B2C Quick Inquiry & WhatsApp Escalation
*As a retail customer (domestic or diaspora), I want to submit travel details and instantly connect via WhatsApp or form, so that I can receive route options, visa requirements, and fares without waiting in an agency line.*
- **AC 1.1:** Hero quick inquiry deep-links to `/contact` pre-populating `service`, `destination`, `date`, and `travelers`.
- **AC 1.2:** Ethiopian phone numbers must strictly validate against `+251` with 9 digits starting with `7` or `9` (e.g., `0911 234 567` or `0711 234 567`). International codes (`+1`, `+44`, `+971`, `+291`, `+254`, etc.) must pass country-length validation.
- **AC 1.3:** Upon successful submission, user sees confirmation screen with reference ID and a one-tap button to open pre-filled WhatsApp chat with the Addis Ababa desk (`+251 116 359 777` / designated agent line).

### US-2: B2B Corporate & Group Travel Request
*As a corporate travel officer or NGO logistics coordinator, I want to submit a formal corporate travel request with billing details and passenger counts, so that our organization receives a formal proforma invoice and route comparison within SLA.*
- **AC 2.1:** Form provides a dedicated `clientType: 'b2b'` toggle exposing organization name, Tax Identification Number (TIN), billing email, and passenger manifests count.
- **AC 2.2:** Supports multi-sector or group requests (>9 passengers) and corporate credit/bank transfer billing preference.
- **AC 2.3:** B2B submissions trigger an automated high-priority tag sent to the corporate ticketing desk.

### US-3: Service-Conditional Travel Customization
*As a traveler interested in multiple services (Flights, Visa Assistance, Tours, Hotels, Car Rental), I want the inquiry form to adjust dynamically to the selected service so I only fill out relevant fields.*
- **AC 3.1:** Dynamic field rendering in Next.js client island based on `service`:
  - `flights`: Departure city, departure/return dates, trip type, travel class.
  - `visa`: Destination country, visa category (tourist, business, student), intended travel window.
  - `tours`: Tour duration, target package (Simien, Lalibela, Danakil, Bale, custom).
  - `hotels`: Check-in, check-out, room category, occupancy.
  - `car-rental`: Vehicle type (4WD Prado/Land Cruiser for rough terrain vs city sedan), chauffeur vs self-drive, pickup/drop-off dates.
- **AC 3.2:** Double validation: Client-side validation for instant UI feedback and server-action validation in `lib/inquiry/actions.ts`.

### US-4: Multi-Office Routing & Currency Preference
*As a client in Addis Ababa, Asmara, or Kampala, I want to route my request to the appropriate regional office and specify my currency preference (ETB vs USD).*
- **AC 4.1:** Users can select preferred servicing branch: Addis Ababa (HQ), Asmara, or Kampala.
- **AC 4.2:** Form clarifies currency eligibility (ETB for Ethiopian citizens/residents; USD/EUR for foreign passports/diaspora tickets under NBE guidelines).

---

## 3. Scope: What Ships in v1 vs What Does Not

```
┌──────────────────────────────────────────────┬──────────────────────────────────────────────┐
│ IN SCOPE (v1 MVP)                            │ OUT OF SCOPE (Deferred to v2 / v3)           │
├──────────────────────────────────────────────┼──────────────────────────────────────────────┤
│ • Next.js 16 App Router responsive web app   │ • Real-time GDS/Amadeus API instant checkout │
│ • Service-specific dynamic inquiry forms     │ • Direct Telebirr/CBE Birr payment SDK flows │
│ • B2B Corporate inquiry workflow (TIN/org)   │ • User authentication / client login portal  │
│ • Deep-linked Quick Inquiry hero component   │ • Automatic Ethiopian e-Visa API integration │
│ • Dual-layer validation (Ethiopian phone/date│ • Automated dynamic flight pricing engine    │
│ • WhatsApp click-to-chat with message prep   │ • Full Amharic / Tigrinya localization       │
│ • Server Action CRM/Webhook forwarder        │ • Native iOS/Android mobile applications     │
│ • Multi-office directory (Addis/Asmara/UG)   │ • Real-time seat selection map               │
└──────────────────────────────────────────────┴──────────────────────────────────────────────┘
```

---

## 4. Data Model Changes

Update `lib/inquiry/schema.ts` to support both B2C and B2B workflows, regional branch routing, and currency context:

```typescript
// Core Data Model Update in lib/inquiry/schema.ts
export type ClientType = 'b2c' | 'b2b'
export type OfficeLocation = 'addis-ababa' | 'asmara' | 'kampala'
export type CurrencyPreference = 'ETB' | 'USD' | 'EUR'

export type InquiryData = {
  // Classification & Routing
  clientType: ClientType
  preferredOffice: OfficeLocation
  currencyPreference: CurrencyPreference
  
  // Contact Information
  fullName: string
  countryCode: string
  phone: string
  email: string
  destination: string
  travelers: string
  notes: string

  // B2B Specific Fields (Required if clientType === 'b2b')
  companyName?: string
  companyTin?: string
  billingEmail?: string
  paymentTerms?: 'advance' | 'bank-transfer' | 'corporate-credit'

  // Service Selection & Dynamic Payloads
  service: ServiceId | ''
  // Flights
  departureCity: string
  departureDate: string
  tripType: 'return' | 'one-way'
  returnDate: string
  travelClass: 'Economy' | 'Premium Economy' | 'Business'
  // Visa
  visaPurpose: string
  travelPeriod: string
  // Tours
  tourDuration: string
  packageType?: 'cultural' | 'historical' | 'adventure' | 'custom'
  // Hotels
  checkIn: string
  checkOut: string
  accommodation: string
  // Car Rental
  pickupLocation: string
  pickupDate: string
  dropoffDate: string
  vehicle: string
  driverOption?: 'with-driver' | 'self-drive'
}

export type InquiryPayload = InquiryData & {
  inquiryId: string          // Generated UUID / CUID
  submittedAt: string        // ISO 8601 string
  sourceChannel: 'web-form' | 'quick-inquiry'
  sourceUrl: string
}
```

---

## 5. Edge Cases & Failure States

1. **Unstable 3G/Mobile Network Drop on Submission:**
   - *State:* Request times out or connection drops mid-flight.
   - *Mitigation:* Form fields persist in `sessionStorage` until submission succeeds; clear retry button with non-blocking feedback.
2. **Invalid Ethiopian Phone Number Syntax:**
   - *State:* User inputs landlines as mobile, drops leading zero, or inputs 10 digits.
   - *Mitigation:* `normalizePhone()` strips spaces/dashes; regex strictly enforces `^[79]\d{8}$` for `+251` and provides inline error message: `"Ethiopian mobile numbers must be 9 digits starting with 9 or 7 (e.g. 0911 234 567)"`.
3. **Inconsistent Date Logic:**
   - *State:* `returnDate < departureDate` or `dropoffDate < pickupDate` or dates in the past.
   - *Mitigation:* `validateInquiry()` checks `Date.parse(returnDate) >= Date.parse(departureDate)` and enforces min-date HTML attribute to today's date.
4. **Webhook/CRM Down or Rejected:**
   - *State:* Outbound webhook to CRM/Google Sheets/Telegram bot fails.
   - *Mitigation:* Server Action catches error, logs incident with `inquiryId`, and returns `{ status: 'received', delivered: false, fallbackWhatsAppUrl: '...' }` allowing the client to directly ping the ticketing desk via WhatsApp without re-entering data.
5. **NBE Currency Restriction Violation:**
   - *State:* Domestic citizen attempting international payment in ETB without proper ticket issuance eligibility.
   - *Mitigation:* Informational badge on flight ticket inquiry: `"Fares for Ethiopian residents billed in ETB; foreign passport holders billed in foreign currency as per NBE directives."`

---

## 6. Open Questions for Decision

1. **CRM / Lead Destination Pipeline:** What is the primary destination for v1 form leads before a full CRM integration—Telegram channel webhook, Google Sheets via Zapier/Make, direct email via Resend/Postmark, or a Postgres/Supabase table?
2. **B2B Credit & Quotation Requirements:** Do corporate clients require instant downloadable PDF proforma estimates, or is manual turnaround within 2 hours acceptable for v1?
3. **Office Phone vs Agent Phone WhatsApp Numbers:** Should the WhatsApp button direct to the fixed office number (`+251 116 359 777`) or a dedicated mobile agent number with an active WhatsApp Business account (`+251 9...`)?
4. **Tour Deposit & Payment Policy:** In v1, will offline bank deposits (CBE, Awash, Telebirr merchant code) require reference code entry on the site, or will all payment coordination happen strictly off-platform via travel agents?
