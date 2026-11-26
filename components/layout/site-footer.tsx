import Link from 'next/link'
import { Clock, Mail, Phone } from 'lucide-react'
import { siteConfig, PLACEHOLDER } from '@/lib/site-config'
import { services } from '@/lib/services'
import { Logo } from '@/components/brand/logo'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { secondaryNav } from '@/lib/nav'

const socials = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'telegram', label: 'Telegram' },
  { key: 'tiktok', label: 'TikTok' },
] as const

export function SiteFooter() {
  const year = new Date().getFullYear()
  const hasSocials = socials.some((s) => siteConfig.social[s.key])
  const iconProps = {
    className: 'mt-0.5 size-4 shrink-0 text-gold',
    strokeWidth: 1.75,
    'aria-hidden': true,
  } as const

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo inverted />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
            Personal travel support with flights, visa preparation, tours, hotels and car rental for travelers in
            Ethiopia.
          </p>
          <WhatsAppButton
            message="Hello Eagle Travel, I would like help planning a trip."
            variant="light"
            className="mt-7"
          />
        </div>

        <nav aria-label="Footer services" className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-white">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer company" className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-sm font-semibold text-white">Offices</h2>
          <ul className="mt-5 space-y-5 text-sm text-white/75">
            {siteConfig.offices
              .filter((o) => o.primary)
              .map((o) => (
                <li key={o.city}>
                  <p className="font-semibold text-white">
                    {o.city}
                    <span className="ml-2 font-normal text-white/50">{o.country}</span>
                  </p>
                  <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                    <a href={`mailto:${o.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                      <Mail {...iconProps} className="mt-0 size-4 shrink-0 text-gold" />
                      {o.email}
                    </a>
                    <a
                      href={`tel:${o.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 transition-colors hover:text-white"
                    >
                      <Phone {...iconProps} className="mt-0 size-4 shrink-0 text-gold" />
                      {o.phone}
                    </a>
                  </p>
                </li>
              ))}
            <li className="text-white/60">
              <Link href="/contact" className="transition-colors hover:text-white">
                Other locations →
              </Link>
            </li>
            <li className="flex gap-3 border-t border-white/15 pt-4 text-white/60">
              <Clock {...iconProps} className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>Opening hours: {siteConfig.office.hours ?? PLACEHOLDER}</span>
            </li>
          </ul>
          {hasSocials && (
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-white">Follow us</h3>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {socials.map((s) => {
                  const url = siteConfig.social[s.key]
                  return (
                    <li key={s.key}>
                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex border border-white/25 px-3 py-1.5 transition-colors hover:bg-white/10"
                        >
                          {s.label}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {siteConfig.name}. Inquiries are requests for assistance, not confirmed bookings.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
