import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { DashboardPreview } from './DashboardPreview'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-24 pt-40 md:pb-32 md:pt-48">
      {/* هاله‌های نرم پس‌زمینه */}
      <div className="glow -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 bg-accent/20" />
      <div className="glow top-64 -right-40 h-[360px] w-[360px] bg-sky-400/10" />
      <div className="glow top-96 -left-40 h-[360px] w-[360px] bg-accent-3/15" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink-2 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
            <Sparkles className="size-4 text-accent" strokeWidth={1.75} />
            راهکار اختصاصی برای واحدهای صنعتی و تولیدی
          </span>

          <h1 className="mt-8 text-4xl font-bold leading-[1.25] tracking-tight sm:text-6xl md:text-7xl">
            <span className="text-gradient">شناسنامه دیجیتال</span>
            <br />
            برای هر محصول شما
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-[1.9] text-ink-2 md:text-[22px] md:leading-[1.8]">
            سامانه جامع ردیابی و مدیریت محصول، مسیر حرکت هر محصول را از لحظه ورود مواد اولیه تا
            تحویل به مشتری، شفاف و لحظه‌ای رصد می‌کند؛ دقیقاً منطبق با فرآیندهای مجموعه شما.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#request"
              className="inline-flex h-14 items-center justify-center rounded-full bg-linear-to-l from-accent to-accent-2 px-9 text-base font-semibold text-white shadow-[0_12px_40px_rgba(108,92,255,0.35)] transition-transform duration-250 hover:scale-[1.02]"
            >
              ثبت درخواست نیازسنجی رایگان
            </a>
            <a
              href="#features"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line bg-surface px-8 text-base font-medium text-ink transition-transform duration-250 hover:scale-[1.02]"
            >
              آشنایی با قابلیت‌ها
              <ArrowDown className="size-4 text-ink-2" strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="mt-20 md:mt-24"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  )
}
