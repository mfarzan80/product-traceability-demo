import { useState, type FormEvent } from 'react'
import { CalendarCheck, CheckCircle2, Send } from 'lucide-react'
import { FadeUp } from './FadeUp'

const needOptions = [
  'سامانه ردیابی و مدیریت محصول',
  'اتوماسیون فرم‌ها و حذف کاغذبازی',
  'داشبورد مدیریتی و گزارش‌ساز',
  'مدیریت انبار و موجودی',
  'نرم‌افزار اختصاصی دیگر',
  'هنوز مطمئن نیستم — نیاز به مشاوره دارم',
]

const inputClass =
  'w-full rounded-2xl border border-line bg-bg px-4 py-3.5 text-[15px] outline-none transition-colors duration-250 placeholder:text-ink-2/50 focus:border-accent'

export function RequestSection() {
  const [submitted, setSubmitted] = useState(false)

  // TODO: اتصال دکمه «ثبت درخواست جلسه نیازسنجی» به مقصد نهایی (فرم، تقویم آنلاین یا تماس)
  const handleRequestClick = () => {
    // فعلاً کاربر را به فرم نیازسنجی همین صفحه هدایت می‌کنیم
    document.getElementById('needs-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  // TODO: ارسال اطلاعات فرم به سرور / ایمیل / پیام‌رسان — فعلاً فقط پیام موفقیت محلی نمایش داده می‌شود
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="request" className="px-4 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* بنر ثبت درخواست */}
        <FadeUp>
          <div className="relative overflow-hidden rounded-[28px] bg-dark px-6 py-16 text-center md:px-16 md:py-20">
            <div className="glow -top-24 left-1/2 h-[280px] w-[560px] -translate-x-1/2 bg-accent/30" />

            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.4] text-white md:text-5xl md:leading-[1.35]">
                آماده‌اید زنجیره تولیدتان را <span className="text-gradient">شفاف</span> کنید؟
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-[1.9] text-white/60">
                گام نخست، یک جلسه نیازسنجی اولیه است؛ بدون هزینه و بدون تعهد. طرح تفصیلی، فازبندی
                اجرا و برآورد زمان و هزینه، اختصاصی برای مجموعه شما تدوین می‌شود.
              </p>
              <button
                type="button"
                onClick={handleRequestClick}
                className="mt-10 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-linear-to-l from-accent to-accent-2 px-10 text-base font-semibold text-white shadow-[0_12px_40px_rgba(108,92,255,0.4)] transition-transform duration-250 hover:scale-[1.02]"
              >
                <CalendarCheck className="size-5" strokeWidth={1.75} />
                ثبت درخواست جلسه نیازسنجی
              </button>
            </div>
          </div>
        </FadeUp>

        {/* فرم نیازسنجی — برای مجموعه‌هایی که نیاز دیگری دارند */}
        <div id="needs-form" className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeUp className="lg:pt-8">
            <span className="inline-block rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-accent">
              نیازسنجی
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-[1.35] tracking-tight md:text-5xl">
              نیاز دیگری <span className="text-gradient">دارید؟</span>
            </h2>
            <p className="mt-5 text-lg leading-[1.9] text-ink-2">
              شاید اولویت امروز مجموعه شما، ردیابی محصول نباشد؛ اما هر واحد صنعتی، جایی برای
              دیجیتالی‌شدن دارد. نیاز خود را با ما در میان بگذارید تا راهکار متناسب با آن را
              طراحی کنیم — از اتوماسیون فرم‌ها تا داشبوردهای مدیریتی و نرم‌افزارهای کاملاً
              اختصاصی.
            </p>
            <ul className="mt-8 space-y-4">
              {['پاسخ‌گویی در کمتر از ۴۸ ساعت', 'مشاوره اولیه رایگان', 'بدون هیچ تعهدی'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-ink">
                  <CheckCircle2 className="size-5 text-accent" strokeWidth={1.75} />
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-[28px] border border-line bg-surface p-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)] md:p-10">
              {submitted ? (
                <div className="flex min-h-96 flex-col items-center justify-center text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-accent/10 text-accent">
                    <CheckCircle2 className="size-8" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">درخواست شما ثبت شد</h3>
                  <p className="mt-3 max-w-sm leading-[1.9] text-ink-2">
                    از اعتماد شما سپاسگزاریم. در اولین فرصت برای هماهنگی بیشتر با شما تماس
                    خواهیم گرفت.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium">
                        نام و نام خانوادگی <span className="text-accent">*</span>
                      </label>
                      <input id="name" name="name" required className={inputClass} placeholder="مثلاً: علی محمدی" />
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-2 block text-sm font-medium">
                        نام مجموعه / شرکت
                      </label>
                      <input id="company" name="company" className={inputClass} placeholder="مثلاً: صنایع فلزی البرز" />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                        شماره تماس <span className="text-accent">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        dir="ltr"
                        className={`${inputClass} text-right`}
                        placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷"
                      />
                    </div>
                    <div>
                      <label htmlFor="industry" className="mb-2 block text-sm font-medium">
                        حوزه فعالیت
                      </label>
                      <input id="industry" name="industry" className={inputClass} placeholder="مثلاً: تولید قطعات خودرو" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="need" className="mb-2 block text-sm font-medium">
                      چه نیازی دارید؟ <span className="text-accent">*</span>
                    </label>
                    <select id="need" name="need" required defaultValue="" className={`${inputClass} appearance-none`}>
                      <option value="" disabled>
                        یک گزینه را انتخاب کنید…
                      </option>
                      {needOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="description" className="mb-2 block text-sm font-medium">
                      شرح نیاز یا چالش شما
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      className={`${inputClass} resize-none`}
                      placeholder="چالش فعلی مجموعه خود را چند خط برای ما بنویسید؛ مثلاً: گزارش‌های تولید ما دستی تهیه می‌شود و…"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-linear-to-l from-accent to-accent-2 text-base font-semibold text-white shadow-[0_12px_40px_rgba(108,92,255,0.3)] transition-transform duration-250 hover:scale-[1.02]"
                  >
                    <Send className="size-5" strokeWidth={1.75} />
                    ارسال درخواست
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
