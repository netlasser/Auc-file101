import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { guides } from '@/lib/guides'
import { Container, Eyebrow, PrimaryLink, TextLink } from '@/components/sections/shared'

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  return guide ? { title: guide.title, description: guide.excerpt } : {}
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) notFound()

  return (
    <article>
      <Container className="max-w-3xl py-14 md:py-20">
        <TextLink href="/guides">All travel guides</TextLink>
        <Eyebrow className="mt-8">
          {guide.category} · {guide.readMinutes} min read
        </Eyebrow>
        <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-5xl md:leading-[1.08]">
          {guide.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{guide.excerpt}</p>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden">
          <Image
            src={guide.image}
            alt={guide.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="mt-12 space-y-12">
          {guide.sections.map((s) => (
            <section key={s.heading} className="border-t border-foreground/12 pt-6">
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{s.heading}</h2>
              {s.body && <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>}
              {s.items && (
                <ul className="mt-5 space-y-3">
                  {s.items.map((i) => (
                    <li
                      key={i}
                      className="border-l-2 border-gold pl-4 leading-relaxed text-muted-foreground"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="mt-14 border-t-2 border-primary bg-surface px-6 py-8 md:px-10 md:py-10">
          <p className="text-xl font-semibold tracking-[-0.015em]">Need help preparing for your trip?</p>
          <p className="mt-2 text-muted-foreground">Send us your travel plans and an advisor will help.</p>
          <PrimaryLink href="/contact#inquiry" className="mt-6">
            Start your inquiry
          </PrimaryLink>
        </div>
      </Container>
    </article>
  )
}
