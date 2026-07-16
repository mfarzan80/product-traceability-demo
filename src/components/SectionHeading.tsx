import { FadeUp } from './FadeUp'

type SectionHeadingProps = {
  overline: string
  title: string
  highlight?: string
  subtitle?: string
  dark?: boolean
}

/** تیتر استاندارد سکشن‌ها: برچسب کوچک + عنوان (با یک واژه گرادیانی) + زیرعنوان */
export function SectionHeading({ overline, title, highlight, subtitle, dark = false }: SectionHeadingProps) {
  return (
    <FadeUp className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
      <span
        className={`inline-block rounded-full border px-4 py-1.5 text-sm font-medium ${
          dark ? 'border-white/15 bg-white/5 text-accent-3' : 'border-line bg-surface text-accent'
        }`}
      >
        {overline}
      </span>
      <h2
        className={`mt-6 text-4xl font-bold leading-[1.3] tracking-tight md:text-5xl ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-[1.9] ${dark ? 'text-white/60' : 'text-ink-2'}`}>{subtitle}</p>
      )}
    </FadeUp>
  )
}
