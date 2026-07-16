import { FileWarning, EyeOff, SearchX, TimerReset, ClipboardX } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const challenges = [
  {
    Icon: FileWarning,
    title: 'اطلاعات پراکنده و جزیره‌ای',
    text: 'پراکندگی اطلاعات تولید در فرم‌های کاغذی و فایل‌های جدا از هم، تجمیع و تحلیل داده‌ها را دشوار می‌کند.',
  },
  {
    Icon: EyeOff,
    title: 'نبود تصویر لحظه‌ای از تولید',
    text: 'هیچ نمای قابل اتکایی از وضعیت محصولات در ایستگاه‌های خط تولید و موجودی انبارها در دسترس نیست.',
  },
  {
    Icon: SearchX,
    title: 'رهگیری دشوار ایرادات کیفی',
    text: 'شناسایی مرحله، ماشین، اپراتور یا ماده اولیه مؤثر در بروز مشکل، زمان‌بر و گاهی ناممکن است.',
  },
  {
    Icon: TimerReset,
    title: 'خطای انسانی و اتلاف زمان',
    text: 'ثبت و جمع‌بندی دستی اطلاعات، هم خطا ایجاد می‌کند و هم وقت کارشناسان را صرف گزارش‌های تکراری می‌کند.',
  },
  {
    Icon: ClipboardX,
    title: 'ناتوانی در پاسخ به ممیزی‌ها',
    text: 'پاسخ‌گویی سریع به ممیزی‌ها، الزامات استانداردها و درخواست‌های مستندسازی مشتریان ممکن نیست.',
  },
]

export function Challenges() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          overline="چرا ردیابی محصول؟"
          title="چالش‌هایی که هر روز"
          highlight="هزینه می‌سازند"
          subtitle="بسیاری از واحدهای تولیدی با وجود فرآیندهای فنی توانمند، در مدیریت اطلاعات تولید با این چالش‌های مشترک روبه‌رو هستند."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge, i) => (
            <FadeUp key={challenge.title} delay={i * 0.06}>
              <div className="group h-full rounded-3xl border border-line bg-surface p-8 transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/8 text-accent">
                  <challenge.Icon className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{challenge.title}</h3>
                <p className="mt-3 leading-[1.9] text-ink-2">{challenge.text}</p>
              </div>
            </FadeUp>
          ))}

          {/* کارت جمع‌بندی */}
          <FadeUp delay={0.3}>
            <div className="flex h-full flex-col justify-center rounded-3xl bg-dark p-8 text-white">
              <h3 className="text-xl font-semibold leading-[1.6]">
                سامانه ردیابی محصول، این چالش‌ها را{' '}
                <span className="text-gradient">ریشه‌ای</span> برطرف می‌کند
              </h3>
              <p className="mt-3 leading-[1.9] text-white/60">
                با ایجاد یک بستر یکپارچه اطلاعاتی، زیرساخت تصمیم‌گیری مبتنی بر داده در سازمان شما
                فراهم می‌شود.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
