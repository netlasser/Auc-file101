import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const LOGO_SRC = '/images/logo.webp'
const LOGO_ALT = 'Eagle Travel and Tours'

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4',
        inverted && 'bg-white px-3 py-2',
        className,
      )}
      aria-label="Eagle Travel and Tour, home"
    >
      <Image
        src={LOGO_SRC}
        alt={LOGO_ALT}
        width={168}
        height={56}
        priority
        className="h-10 w-auto md:h-11"
      />
    </Link>
  )
}
