import {
  ScanBarcode,
  Activity,
  ArrowLeftRight,
  Warehouse,
  BadgeCheck,
  Users,
  BarChart3,
  Cable,
  MoveLeft,
  MoveRight,
} from 'lucide-react'
import { FadeUp } from './FadeUp'
import { SectionHeading } from './SectionHeading'

const features = [
  {
    Icon: ScanBarcode,
    title: 'ردیابی کامل چرخه حیات محصول',
    text: 'کد شناسایی یکتا و شناسنامه دیجیتال برای هر محصول یا بهر تولیدی؛ با پشتیبانی از شماره سریال، بارکد، QR Code و RFID.',
  },
  {
    Icon: Activity,
    title: 'پایش شرایط فرآیندی',
    text: 'ثبت دقیق پارامترهای فرآیندی در هر ایستگاه با فرم‌های اختصاصی، اعتبارسنجی خودکار داده‌ها و هشدار در صورت مغایرت.',
  },
  {
    Icon: ArrowLeftRight,
    title: 'مدیریت انتقال و گردش محصول',
    text: 'پیگیری انتقال محصولات میان کارگاه‌ها و انبارها؛ ورود به هر مرحله، منوط به تکمیل موفق مراحل پیشین است.',
  },
  {
    Icon: Warehouse,
    title: 'مدیریت موجودی انبارها',
    text: 'پایش دقیق موجودی مواد اولیه، نیمه‌ساخته و محصول نهایی با به‌روزرسانی خودکار بر اساس رخدادهای تولید.',
  },
  {
    Icon: BadgeCheck,
    title: 'کنترل کیفیت و گردش کار تأیید',
    text: 'ثبت نتایج بازرسی‌ها، گردش کار چندمرحله‌ای تأیید/رد، مدیریت محصولات نامنطبق، قرنطینه و اقدامات اصلاحی.',
  },
  {
    Icon: Users,
    title: 'مدیریت کاربران و سطوح دسترسی',
    text: 'دسترسی نقش‌محور (ورود اطلاعات، مشاهده، تأیید)، ثبت ردپای کامل عملیات (Audit Trail) و تشخیص خودکار شیفت کاری.',
  },
  {
    Icon: BarChart3,
    title: 'گزارش‌گیری جامع و داشبورد مدیریتی',
    text: 'گزارش‌های تحلیلی و شاخص‌های کلیدی عملکرد (KPI)، جستجوی پیشرفته، نمودارهای مدیریتی و خروجی اکسل.',
  },
  {
    Icon: Cable,
    title: 'یکپارچه‌سازی و مدیریت داده‌ها',
    text: 'اتصال به ERP، اتوماسیون صنعتی و تجهیزات اندازه‌گیری؛ ورود سوابق گذشته از اکسل و پیوست مستندات به هر رکورد.',
  },
]

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div className="glow top-24 -left-52 h-[420px] w-[420px] bg-accent/10" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          overline="قابلیت‌های کلیدی"
          title="هر آنچه برای رهگیری تولید"
          highlight="نیاز دارید"
          subtitle="این فهرست، فهرستی بسته نیست؛ متناسب با نیاز مجموعه شما قابل کاهش، افزایش یا تغییر است."
        />

        {/* دو پرسش کلیدی که سامانه در هر لحظه پاسخ می‌دهد */}
        <div className="mb-14 grid gap-6 md:grid-cols-2">
          <FadeUp>
            <div className="flex h-full items-center gap-5 rounded-3xl border border-line bg-surface p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent/8 text-accent">
                <MoveLeft className="size-6" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-lg font-semibold">«این محصول از چه مسیری عبور کرده است؟»</p>
                <p className="mt-1 text-ink-2">رهگیری رو به عقب؛ از محصول نهایی تا منشأ مواد و فرآیندها.</p>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="flex h-full items-center gap-5 rounded-3xl border border-line bg-surface p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent/8 text-accent">
                <MoveRight className="size-6" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-lg font-semibold">«محصولات متأثر از یک شرایط خاص، کدام‌اند؟»</p>
                <p className="mt-1 text-ink-2">رهگیری رو به جلو؛ از ماده اولیه تا تمام محصولات نهایی مرتبط.</p>
              </div>
            </div>
          </FadeUp>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FadeUp key={feature.title} delay={(i % 4) * 0.06}>
              <div className="h-full rounded-3xl border border-line bg-surface p-7 transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-accent to-accent-2 text-white">
                  <feature.Icon className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-lg font-semibold leading-[1.6]">{feature.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.9] text-ink-2">{feature.text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
