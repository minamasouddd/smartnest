import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  actionLabel?: string
  actionTo?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-3 border-b border-sand pb-5 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
      <div className="max-w-xl">
        {eyebrow && (
          <p className="text-[10px] font-medium tracking-[0.2em] text-taupe uppercase sm:text-[11px]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1.5 font-serif text-2xl font-normal text-espresso sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm leading-relaxed text-taupe-dark">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start text-xs font-medium tracking-[0.15em] text-espresso uppercase transition-colors hover:text-taupe-dark sm:self-auto"
        >
          {actionLabel}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  )
}
