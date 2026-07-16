import { Blocks, Puzzle, Infinity as InfinityIcon, Layers, TrendingUp, Workflow } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const items = [
  {
    Icon: Blocks,
    title: 'معماری ماژولار',
    text: 'تنها ماژول‌های مورد نیاز خود را مستقر کنید و در آینده، سایر بخش‌ها را گام‌به‌گام اضافه نمایید.',
  },
  {
    Icon: Puzzle,
    title: 'انطباق کامل با فرآیندهای شما',
    text: 'فرم‌ها، گردش‌کارها، قواعد کدگذاری و گزارش‌ها، دقیقاً مطابق ادبیات جاری سازمان شما پیکربندی می‌شود.',
  },
  {
    Icon: InfinityIcon,
    title: 'توسعه نامحدود امکانات',
    text: 'هر قابلیت جدیدی که مجموعه شما نیاز داشته باشد، در قالب فازهای توسعه قابل طراحی و افزودن است.',
  },
  {
    Icon: Layers,
    title: 'اجرای فازبندی‌شده',
    text: 'استقرار از واحدها و قابلیت‌های اولویت‌دار آغاز می‌شود و به‌تدریج به سایر بخش‌ها گسترش می‌یابد.',
  },
  {
    Icon: TrendingUp,
    title: 'رشد همگام با سازمان',
    text: 'با تغییر فرآیندها یا افزودن خطوط تولید جدید، سامانه بدون بازطراحی کلی، قابل توسعه است.',
  },
  {
    Icon: Workflow,
    title: 'طراحی بر اساس نیازسنجی',
    text: 'نسخه نهایی نرم‌افزار پس از نیازسنجی دقیق از مجموعه شما طراحی و پیاده‌سازی می‌شود؛ نه پیش از آن.',
  },
]

export function Extensibility() {
  return (
    <section className="px-4 py-12 md:py-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-dark px-6 py-20 md:px-16 md:py-28">
        <div className="glow -top-32 left-1/2 h-[320px] w-[560px] -translate-x-1/2 bg-accent/25" />
        <div className="glow -bottom-40 -right-20 h-[320px] w-[320px] bg-accent-3/15" />

        <div className="relative">
          <SectionHeading
            dark
            overline="توسعه‌پذیری"
            title="نرم‌افزاری که با نیاز شما"
            highlight="شکل می‌گیرد"
            subtitle="هیچ دو واحد تولیدی، فرآیندهای کاملاً یکسانی ندارند؛ این سامانه از ابتدا با رویکرد «طراحی بر اساس نیاز مشتری» معماری شده است."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <FadeUp key={item.title} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors duration-250 hover:bg-white/8">
                  <span className="grid size-11 place-items-center rounded-2xl bg-accent/20 text-accent-3">
                    <item.Icon className="size-5.5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.9] text-white/60">{item.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-14 text-center">
            <p className="mx-auto max-w-2xl text-xl font-medium leading-[1.8] text-white/85">
              به بیان ساده: نرم‌افزار نهایی، <span className="text-gradient">محصولِ نیاز شماست</span>؛ نه
              محصولی آماده که سازمان ناچار به انطباق با آن باشد.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
