import { cn } from '@/lib/utils'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/brand/whatsapp-icon'

type Props = {
  message: string
  label?: string
  variant?: 'solid' | 'outline' | 'light'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const variants = {
  solid: 'bg-whatsapp text-white hover:bg-whatsapp/90',
  outline: 'border border-border bg-background text-foreground hover:bg-surface',
  light: 'bg-white text-foreground hover:bg-white/90',
}
const sizes = {
  sm: 'h-9 px-3 text-sm gap-2',
  md: 'h-11 px-4 text-sm gap-2',
  lg: 'h-12 px-5 text-base gap-2.5',
}

export function WhatsAppButton({ message, label = 'Chat on WhatsApp', variant = 'solid', size = 'md', className }: Props) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-md font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <WhatsAppIcon className={cn('size-5 shrink-0', variant !== 'solid' && 'text-whatsapp')} />
      <span>{label}</span>
      <span className="sr-only">(opens WhatsApp in a new tab)</span>
    </a>
  )
}
