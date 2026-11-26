'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainNav, primaryNav, secondaryNav } from '@/lib/nav'
import { Logo } from '@/components/brand/logo'
import { WhatsAppButton } from '@/components/whatsapp/whatsapp-button'
import { LanguageSelector } from './language-selector'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8 lg:h-[4.5rem]">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-brand-blue',
                    isActive(item.href) && 'text-brand-blue',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSelector className="hidden md:inline-flex" />
          <WhatsAppButton
            message="Hello Eagle Travel, I would like help planning a trip."
            label="WhatsApp"
            size="sm"
            className="hidden sm:inline-flex"
          />
          <Link
            href="/plan"
            className="hidden h-9 items-center whitespace-nowrap rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex"
          >
            Start your trip brief
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center border border-border xl:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:max-h-[calc(100dvh-4.5rem)] xl:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-6">
            <p className="mb-2 text-sm font-semibold text-muted-foreground">Explore</p>
            <ul className="border-t border-border">
              {mainNav.map((item) => (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    className={cn('block py-3.5 text-base font-medium', isActive(item.href) && 'text-brand-blue')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 mb-2 text-sm font-semibold text-muted-foreground">Services</p>
            <ul className="border-t border-border">
              {primaryNav.map((item) => (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    className={cn('block py-3.5 text-base font-medium', isActive(item.href) && 'text-brand-blue')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 mb-2 text-sm font-semibold text-muted-foreground">Company</p>
            <ul className="border-t border-border">
              {secondaryNav.map((item) => (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    className={cn('block py-3.5 text-base font-medium', isActive(item.href) && 'text-brand-blue')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/plan"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start your trip brief
              </Link>
              <WhatsAppButton message="Hello Eagle Travel, I would like help planning a trip." size="lg" />
              <LanguageSelector className="self-start" />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
