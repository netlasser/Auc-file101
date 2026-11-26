import { Container, Eyebrow } from './shared'

export function LegalPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  return (
    <Container className="max-w-3xl py-12 md:py-16">
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{title}</h1>
      <p role="note" className="mt-6 rounded-md border border-gold/60 bg-gold/10 p-4 text-sm">
        Draft for review. This page must be reviewed and approved by Eagle Travel and a qualified legal advisor before
        publication.
      </p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-bold">{s.heading}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>
    </Container>
  )
}
