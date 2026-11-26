import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * English is the only published locale. Amharic is listed but disabled until
 * verified translations are supplied; then enable it and add locale routing.
 */
export const locales = [
  { code: 'en', label: 'English', available: true },
  { code: 'am', label: 'አማርኛ', available: false },
] as const

export function LanguageSelector({ className }: { className?: string }) {
  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <Globe className="pointer-events-none absolute left-2.5 size-4 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
      <label htmlFor="language" className="sr-only">
        Language
      </label>
      <select
        id="language"
        defaultValue="en"
        className="h-9 appearance-none rounded-md border border-border bg-background pr-3 pl-8 text-sm font-medium text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-ring"
      >
        {locales.map((l) => (
          <option key={l.code} value={l.code} disabled={!l.available} lang={l.code}>
            {l.available ? l.label : `${l.label} (coming soon)`}
          </option>
        ))}
      </select>
    </div>
  )
}
