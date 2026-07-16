import { ChevronDown } from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const faqs = [
  {
    q: 'آیا این سامانه برای صنعت ما مناسب است؟',
    a: 'بله. سامانه فارغ از نوع محصول، مقیاس تولید و ساختار سازمانی، برای هر واحد صنعتی و تولیدی قابل استقرار است و متناسب با نیازها و فرآیندهای اختصاصی همان مجموعه طراحی و توسعه می‌یابد.',
  },
  {
    q: 'آیا باید فرآیندهای خود را با نرم‌افزار تطبیق دهیم؟',
    a: 'خیر؛ دقیقاً برعکس. فرم‌های ورود اطلاعات، گردش‌کارهای تأیید، قواعد کدگذاری و گزارش‌ها مطابق با فرآیندها و ادبیات جاری سازمان شما طراحی و پیکربندی می‌شود.',
  },
  {
    q: 'آیا با سیستم‌های موجود ما (ERP و اتوماسیون) یکپارچه می‌شود؟',
    a: 'بله. سامانه قابلیت یکپارچه‌سازی با سیستم‌های موجود سازمان نظیر ERP، سیستم‌های اتوماسیون صنعتی و تجهیزات اندازه‌گیری را دارد.',
  },
  {
    q: 'تکلیف اطلاعات دوره‌های گذشته چه می‌شود؟',
    a: 'برای حفظ پیوستگی سوابق، امکان ورود اطلاعات دوره‌های گذشته از طریق فایل‌های اکسل فراهم است. همچنین می‌توان مستندات، تصاویر و فایل‌های داده‌ای را به هر رکورد پیوست کرد.',
  },
  {
    q: 'امنیت اطلاعات تولید چگونه تضمین می‌شود؟',
    a: 'با احراز هویت کاربران، رمزنگاری، کنترل دسترسی نقش‌محور، ثبت وقایع سیستمی و پایگاه داده متمرکز همراه با پشتیبان‌گیری منظم. سامانه می‌تواند صرفاً در شبکه داخلی سازمان مستقر شود.',
  },
  {
    q: 'همکاری از کجا شروع می‌شود؟',
    a: 'گام نخست، برگزاری یک جلسه نیازسنجی اولیه و شناخت فرآیندهای مجموعه شماست تا بر اساس آن، طرح تفصیلی، فازبندی اجرا و برآورد زمان و هزینه به‌صورت اختصاصی تدوین و ارائه گردد.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          overline="سوالات متداول"
          title="پاسخ پرسش‌های"
          highlight="شما"
        />

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FadeUp key={faq.q} delay={i * 0.04}>
              <details className="group rounded-3xl border border-line bg-surface open:shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    className="size-5 shrink-0 text-ink-2 transition-transform duration-250 group-open:rotate-180"
                    strokeWidth={1.75}
                  />
                </summary>
                <p className="px-6 pb-6 leading-[1.9] text-ink-2">{faq.a}</p>
              </details>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
