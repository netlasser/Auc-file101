# AGENTS.md — Eagle Travel and Tour (Inquire 001)

Production marketing and inquiry platform for Eagle Travel and Tour across Ethiopia (Addis Ababa), Eritrea (Asmara), and Uganda (Kampala).
High-performance Next.js App Router application featuring service pages, dynamic multi-service inquiry forms with WhatsApp hand-off, and zero-database architecture.

---

## Tech Stack & Pinned Versions

* **Framework:** Next.js `16.4.6` (App Router, Server Actions, React Server Components)
* **Core Runtime / UI:** React `^19.0.0` / React DOM `^19.0.0`
* **Language:** TypeScript `5.7.3` (ES6 target, `moduleResolution: bundler`, `isolatedModules: true`)
* **Styling Engine:** Tailwind CSS `4.3.3` (`@tailwindcss/postcss: 4.3.3`, CSS-first via `@import 'tailwindcss'`)
* **Component Primitives:** `@base-ui/react` `^1.5.0` (shadcn style `base-nova`, NOT Radix)
* **Design & Animation Utilities:** `class-variance-authority` `^0.7.1`, `clsx` `^2.1.1`, `tailwind-merge` `^3.3.1`, `tw-animate-css` `^1.4.0`
* **Icons:** `lucide-react` `^1.16.0`
* **Telemetry:** `@vercel/analytics` `1.6.1` (mounts strictly when `NODE_ENV === 'production'`)
* **Package Manager:** `pnpm@12.3.4` (strictly pinned; lockfile is `pnpm-lock.yaml`)

---

## Commands: [DEV / BUILD / TEST / LINT]

* **DEV:** `pnpm dev` — Starts Next.js development server on `http://localhost:3000`.
* **BUILD:** `pnpm build` — Creates production bundle via `next build`.
* **TEST:** None configured. No test runner (Jest, Vitest, Playwright) exists in this repository.
* **LINT:** None configured in `package.json`. No ESLint / Biome / Prettier scripts exist.
* **TYPECHECK:** `npx tsc --noEmit` — Run manually before every deploy or commit.
* **START:** `pnpm start` — Runs the production build server.
* **PACKAGE INSTALL:** `pnpm install` — Never use `npm`, `yarn`, or `bun`.

---

## Architecture: Where Things Live and Why

```
├── app/                      # Next.js 16 App Router routing layer
│   ├── layout.tsx            # Global HTML shell (fonts: Plus Jakarta Sans + Noto Sans Ethiopic)
│   ├── globals.css           # Tailwind v4 theme variables, base styles, CSS-only config
│   ├── page.tsx              # Homepage assembling Hero, QuickInquiry, and service overviews
│   ├── contact/page.tsx      # Contact page: parses query params into prefilled inquiry form
│   ├── (services)/           # Service routes: flights, visa, tours, hotels, car-rental
│   │                         # Thin RSC wrappers rendering ServicePage component
│   └── guides/, faq/, about/ # Static editorial content pages
├── components/               # Presentation & UI components
│   ├── brand/                # Brand identity: logo.tsx (white-plate logic), whatsapp-icon.tsx
│   ├── inquiry/              # Client islands: inquiry-form.tsx, quick-inquiry.tsx, fields.tsx
│   ├── layout/               # Global navigation: site-header.tsx, site-footer.tsx, language-selector.tsx
│   ├── sections/             # Shared templates: service-page.tsx, shared.tsx, final-cta.tsx
│   ├── ui/                   # Reusable UI primitives: button.tsx (Base UI Button + CVA)
│   └── whatsapp/             # Floating chat button and contextual CTA links
├── lib/                      # Business logic, types, and data (zero database)
│   ├── services.ts           # Single source of truth for service IDs, labels, routes, and icons
│   ├── inquiry/              # schema.ts (InquiryData, phone/date validators), actions.ts (Server Action)
│   ├── site-config.ts        # Central business data: offices, phone, WhatsApp line, emails
│   ├── destinations.ts       # Destination catalog for tour packages and recommendations
│   ├── guides.ts, faqs.ts    # Static editorial content arrays
│   ├── whatsapp.ts           # wa.me link generator reading siteConfig.whatsappNumber
│   └── utils.ts              # cn() utility merging clsx and tailwind-merge
├── public/                   # Static unoptimized assets (images.unoptimized: true)
│   └── images/               # Destination photos, service imagery, and logo.webp
└── docs/                     # Specifications and PRDs (e.g., prd-travel-and-tour-ethiopia.md)
```

---

## Code Conventions Detected in Codebase

* **Path Aliasing:** Always import via `@/*` resolving to the project root (e.g. `@/components/ui/button`, `@/lib/services`). Never use relative parent paths (`../../`).
* **Content Decoupling:** Store all business data, office locations, FAQs, and destination details in `lib/*.ts`. Never hardcode copy, numbers, or addresses directly into JSX templates.
* **Component Boundaries:** Declare `'use client'` strictly at the top of interactive components (`components/inquiry/*`, `components/layout/site-header.tsx`, `components/whatsapp/*`). Keep server actions strictly isolated with `'use server'` in `lib/inquiry/actions.ts`.
* **Tailwind v4 Theme Tokens:** Use declared theme tokens (`bg-primary`, `text-brand-blue`, `bg-gold`, `bg-surface`, `border-border`, `text-muted-foreground`). Do not use raw hex colors or arbitrary values unless defining tokens in `app/globals.css`.
* **Editorial Layout Hierarchy:**
  * **No Card Grids:** Do not use rounded, heavily shadowed, boxy card grids. Use clean hairline dividers (`border-foreground/12` or `border-border`) and asymmetric 12-column splits.
  * **Headings:** Headings must use `font-semibold tracking-[-0.02em]`.
  * **Eyebrows:** Section labels must be uppercase `tracking-[0.18em]` preceded by a gold accent rule (`<span aria-hidden className="h-px w-6 bg-gold" />`).
  * **Step Identifiers:** Numbered processes use plain zero-padded digits (`01`, `02`, `03`), not icons in filled colored bubbles.
  * **Corner Radius:** Global radius is sharp: `--radius: 0.375rem`. Do not introduce pillowy curves (`rounded-2xl`, `rounded-3xl`).
* **Base UI Primitives:** shadcn is configured with `@base-ui/react` (style: `base-nova`), NOT Radix UI. Use `data-slot` conventions.

---

## Hard Rules: [YOUR NON-NEGOTIABLES]

* **NEVER install dependencies with `npm`, `yarn`, or `bun`:** The package manager is pinned to `pnpm@12.3.4`. Using other tools will break dependencies and invalidate `pnpm-lock.yaml`.
* **NEVER hardcode contact lines, emails, or office information in JSX:** Always consume values from `lib/site-config.ts`. If data is `null`, display `PLACEHOLDER` ("To be confirmed").
* **NEVER weaken or bypass Ethiopian phone number validation:** Ethiopian numbers must strictly validate against `+251` followed by 9 digits starting with `7` or `9` (`^[79]\d{8}$`).
* **NEVER render the logo on dark backgrounds without the white plate:** `public/images/logo.webp` has transparent orange/navy artwork. Render via `<Logo inverted />` inside navy containers; never place raw transparent logo on navy.
* **NEVER add a database client or ORM without explicit architectural approval:** The project is intentionally architected as a static marketing and serverless inquiry pipeline.
* **NEVER enable the Amharic locale in `language-selector.tsx`:** The Amharic selector option must remain disabled until a complete translation dictionary is supplied.
* **NEVER ship code without running `npx tsc --noEmit`:** Do not rely on `pnpm build` to verify type safety.
* **NEVER create a `tailwind.config.js` or `tailwind.config.ts`:** Tailwind v4 uses CSS-first configuration via `@theme inline` in `app/globals.css`.

---

## Gotchas a New Engineer Would Hit in Week 1

1. **`pnpm build` ignores TypeScript errors:** `next.config.mjs` has `typescript: { ignoreBuildErrors: true }`. A build can succeed with 100% exit code 0 even if your code has fatal type errors. Always run `npx tsc --noEmit` locally.
2. **`submitInquiry` is a mock validation stub:** `lib/inquiry/actions.ts` validates data and immediately returns `{ status: 'received', delivered: false }`. It does NOT send emails or store records in a database. Wire a CRM, webhook, or email dispatcher before going live.
3. **Form validation runs twice:** `validateInquiry` in `lib/inquiry/schema.ts` runs on the client first for immediate field error states, then re-runs on the server inside the Server Action. If you update validation schemas, verify both client and server error handling.
4. **Hero QuickInquiry query param mapping:** The hero `QuickInquiry` passes generic query parameters (`service`, `destination`, `date`, `travelers`) to `/contact#inquiry`. `app/contact/page.tsx` maps `date` dynamically to `checkIn` (hotels), `pickupDate` (car rental), `departureDate` (flights), or `travelPeriod` (visa/tours). Adding or altering date fields in forms requires updating this mapper.
5. **No Git version control:** The repository currently has no `.git` directory initialized. Edits are immediate and irreversible via git; back up files or commit after creating a repository before destructive refactors.
6. **Images are unoptimized:** `next.config.mjs` specifies `images: { unoptimized: true }`. Next.js image optimization pipeline is turned off. Images under `public/images/` must be manually compressed and sized before deployment.
7. **Service ID sync:** Every new service requires updates across three files simultaneously: `lib/services.ts` (source of truth), `lib/inquiry/schema.ts` (conditional types and validators), and `app/contact/page.tsx` (parameter mapping).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
