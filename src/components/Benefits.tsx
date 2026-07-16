import { CheckCircle2, ShieldCheck, Server, Lock, Maximize2 } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const benefits = [
  'شفافیت کامل زنجیره تولید و دسترسی لحظه‌ای مدیران به وضعیت محصولات و موجودی‌ها',
  'کاهش چشمگیر خطاهای انسانی و حذف تدریجی فرم‌های کاغذی و فایل‌های پراکنده',
  'رهگیری سریع منشأ ایرادات کیفی، کاهش ضایعات و دوباره‌کاری‌ها',
  'تصمیم‌گیری مبتنی بر داده‌های دقیق و به‌هنگام، به‌جای برآوردهای ذهنی',
  'آمادگی مستندسازی برای ممیزی‌ها، استانداردهای کیفیت و الزامات مشتریان',
  'ارتقای بهره‌وری عملیاتی و ایجاد زیرساخت حرکت به سوی تولید هوشمند',
]

const techNotes = [
  {
    Icon: Server,
    title: 'بستر تحت وب',
    text: 'دسترسی از طریق مرورگر، در شبکه داخلی سازمان یا اینترنت با ملاحظات امنیتی.',
  },
  {
    Icon: ShieldCheck,
    title: 'پایگاه داده متمرکز و امن',
    text: 'نگهداری یکپارچه اطلاعات تولید به همراه سازوکار پشتیبان‌گیری منظم.',
  },
  {
    Icon: Lock,
    title: 'امنیت اطلاعات',
    text: 'احراز هویت، رمزنگاری، کنترل دسترسی نقش‌محور و ثبت وقایع سیستمی.',
  },
  {
    Icon: Maximize2,
    title: 'مقیاس‌پذیری',
    text: 'افزایش تعداد کاربران، ایستگاه‌ها و حجم داده‌ها بدون افت کارایی.',
  },
]

export function Benefits() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          overline="دستاوردها"
          title="سرمایه‌گذاری‌ای که"
          highlight="نتیجه می‌دهد"
          subtitle="مزایا و دستاوردهای مورد انتظار از استقرار سامانه جامع ردیابی و مدیریت محصول."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* فهرست مزایا */}
          <FadeUp>
            <ul className="space-y-5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 size-6 shrink-0 text-accent" strokeWidth={1.75} />
                  <p className="text-lg leading-[1.9] text-ink">{benefit}</p>
                </li>
              ))}
            </ul>
          </FadeUp>

          {/* ملاحظات فنی */}
          <FadeUp delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2">
              {techNotes.map((note) => (
                <div key={note.title} className="rounded-3xl border border-line bg-surface p-6">
                  <span className="grid size-11 place-items-center rounded-2xl bg-accent/8 text-accent">
                    <note.Icon className="size-5.5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-semibold">{note.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.8] text-ink-2">{note.text}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
