import { ImageIcon } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

/*
 * TODO: نمونه‌کارهای واقعی خود را اینجا جایگزین کنید.
 * برای هر نمونه‌کار: `image` را به مسیر تصویر (import شده از src/assets) تغییر دهید
 * و title / description / tags را با متن واقعی پر کنید.
 */
const portfolioItems = [
  {
    image: null, // مثال: import shot1 from '../assets/portfolio/shot1.png'
    title: 'عنوان نمونه‌کار ۱ (جایگزین شود)',
    description:
      'توضیح کوتاه درباره این پروژه، صنعت کارفرما و نتیجه‌ای که به دست آمد. این متن بعداً با محتوای واقعی جایگزین می‌شود.',
    tags: ['برچسب ۱', 'برچسب ۲'],
  },
  {
    image: null,
    title: 'عنوان نمونه‌کار ۲ (جایگزین شود)',
    description:
      'توضیح کوتاه درباره این پروژه، صنعت کارفرما و نتیجه‌ای که به دست آمد. این متن بعداً با محتوای واقعی جایگزین می‌شود.',
    tags: ['برچسب ۱', 'برچسب ۲'],
  },
  {
    image: null,
    title: 'عنوان نمونه‌کار ۳ (جایگزین شود)',
    description:
      'توضیح کوتاه درباره این پروژه، صنعت کارفرما و نتیجه‌ای که به دست آمد. این متن بعداً با محتوای واقعی جایگزین می‌شود.',
    tags: ['برچسب ۱', 'برچسب ۲'],
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div className="glow top-32 -right-52 h-[420px] w-[420px] bg-accent-3/12" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          overline="نمونه‌کارها"
          title="پروژه‌هایی که"
          highlight="به نتیجه رسیده‌اند"
          subtitle="گزیده‌ای از پروژه‌های اجراشده در حوزه نرم‌افزارهای صنعتی و سازمانی."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, i) => (
            <FadeUp key={item.title} delay={(i % 3) * 0.06}>
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  /* جای‌نگهدار تصویر — پس از آماده شدن تصاویر حذف می‌شود */
                  <div className="grid aspect-[4/3] w-full place-items-center border-b border-dashed border-line bg-linear-to-br from-accent/6 via-bg to-accent-3/8">
                    <div className="text-center">
                      <ImageIcon className="mx-auto size-10 text-ink-2/40" strokeWidth={1.75} />
                      <p className="mt-3 text-sm text-ink-2/60">تصویر نمونه‌کار — به‌زودی</p>
                    </div>
                  </div>
                )}

                <div className="p-7">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.9] text-ink-2">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
