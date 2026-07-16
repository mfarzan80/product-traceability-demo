import { Search, DraftingCompass, Code2, FlaskConical, GraduationCap, LifeBuoy } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const steps = [
  {
    Icon: Search,
    title: 'نیازسنجی و شناخت',
    text: 'برگزاری جلسات کارشناسی، بازدید از خطوط تولید و شناخت دقیق فرآیندها، واحدها، انبارها و الزامات اختصاصی مجموعه.',
  },
  {
    Icon: DraftingCompass,
    title: 'طراحی مفهومی',
    text: 'تدوین سند طراحی شامل فرم‌ها، گردش‌کارها، قواعد کدگذاری و گزارش‌ها، و اخذ تأیید کارفرما پیش از آغاز توسعه.',
  },
  {
    Icon: Code2,
    title: 'توسعه و پیاده‌سازی',
    text: 'توسعه فاز‌به‌فاز ماژول‌ها همراه با ارائه نسخه‌های میانی جهت بازخوردگیری مستمر از کارفرما.',
  },
  {
    Icon: FlaskConical,
    title: 'آزمایش و استقرار آزمایشی',
    text: 'اجرای آزمایشی سامانه با داده‌های واقعی خط تولید شما و رفع موارد اصلاحی پیش از راه‌اندازی رسمی.',
  },
  {
    Icon: GraduationCap,
    title: 'آموزش کاربران',
    text: 'آموزش کاربران در سطوح مختلف (اپراتور، کارشناس، مدیر) به همراه ارائه مستندات کاربری.',
  },
  {
    Icon: LifeBuoy,
    title: 'استقرار نهایی و پشتیبانی',
    text: 'راه‌اندازی رسمی سامانه، پشتیبانی مستمر و توسعه قابلیت‌های جدید بر اساس نیازهای آتی سازمان.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          overline="متدولوژی اجرا"
          title="شش گام تا"
          highlight="استقرار کامل"
          subtitle="اجرای پروژه بر پایه یک متدولوژی گام‌به‌گام و با مشارکت مستمر کارفرما انجام می‌شود."
        />

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <FadeUp key={step.title} delay={(i % 3) * 0.06}>
              <li className="relative h-full list-none rounded-3xl border border-line bg-surface p-8 transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/8 text-accent">
                    <step.Icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <span className="text-5xl font-bold leading-none text-ink/6" aria-hidden="true">
                    {['۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶'][i]}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-[1.9] text-ink-2">{step.text}</p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  )
}
