import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Faq } from '@/lib/faqs'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 md:px-8', className)}>{children}</div>
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-sm font-semibold text-brand-blue', className)}>{children}</p>
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
  action,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  id?: string
  className?: string
  action?: ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2
          id={id}
          className={cn(
            'mt-4 text-3xl font-semibold tracking-[-0.02em] text-foreground md:text-[2.5rem] md:leading-[1.12]',
            !eyebrow && 'mt-0',
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-primary',
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
    </Link>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  children?: ReactNode
}) {
  return (
    <section className="border-b border-border bg-surface">
      <Container className="grid items-end gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pb-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground md:text-5xl md:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{description}</p>
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[5/4] overflow-hidden lg:aspect-[4/3] lg:-mr-8 xl:-mr-16">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-primary/5" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export function PrimaryLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gold px-7 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function FaqList({ faqs, className }: { faqs: Faq[]; className?: string }) {
  return (
    <div className={cn('border-t border-border', className)}>
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-base font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t border-foreground/15 pt-5">
          <span className="text-sm font-semibold text-brand-blue tabular-nums">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-foreground">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </li>
      ))}
    </ol>
  )
}
