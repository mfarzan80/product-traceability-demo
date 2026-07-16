import { BadgeCheck, CircleDashed, ShieldAlert } from 'lucide-react'

const kpis = [
  { label: 'محصولات در جریان تولید', value: '۱٬۲۴۸', note: '+۴٪ نسبت به هفته قبل' },
  { label: 'تولید امروز', value: '۳۸۶', note: 'بهر فعال: ۱۲' },
  { label: 'نرخ تأیید کیفی', value: '۹۸/۴٪', note: 'میانگین ۳۰ روز اخیر' },
  { label: 'موجودی انبار نهایی', value: '۵٬۷۳۰', note: 'به‌روزرسانی خودکار' },
]

const weeklyBars = [
  { day: 'شنبه', height: 56 },
  { day: 'یکشنبه', height: 72 },
  { day: 'دوشنبه', height: 64 },
  { day: 'سه‌شنبه', height: 88 },
  { day: 'چهارشنبه', height: 76 },
  { day: 'پنجشنبه', height: 94, label: '۴۲۰' },
  { day: 'جمعه', height: 38 },
]

const events = [
  { code: 'PRD-۱۴۰۵-۰۸۲۱', stage: 'کنترل کیفیت نهایی', status: 'approved' },
  { code: 'PRD-۱۴۰۵-۰۸۲۰', stage: 'ایستگاه مونتاژ ۲', status: 'pending' },
  { code: 'PRD-۱۴۰۵-۰۸۱۷', stage: 'آزمون ابعادی', status: 'quarantine' },
  { code: 'RAW-۱۴۰۵-۲۲۹', stage: 'ورود مواد اولیه', status: 'approved' },
] as const

const statusStyles = {
  approved: { label: 'تأیید شد', className: 'bg-emerald-50 text-emerald-700', Icon: BadgeCheck },
  pending: { label: 'در حال بررسی', className: 'bg-amber-50 text-amber-700', Icon: CircleDashed },
  quarantine: { label: 'قرنطینه', className: 'bg-rose-50 text-rose-700', Icon: ShieldAlert },
}

/** ماکاپ داشبورد مدیریتی — صرفاً نمایشی و با داده‌های فرضی */
export function DashboardPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-5xl select-none">
      <div className="absolute -inset-8 rounded-[40px] bg-linear-to-b from-accent/15 to-transparent blur-2xl" />

      <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface shadow-[0_24px_80px_rgba(17,17,17,0.10)]">
        {/* نوار بالای پنجره */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-rose-300" />
            <span className="size-3 rounded-full bg-amber-300" />
            <span className="size-3 rounded-full bg-emerald-300" />
          </div>
          <p className="text-sm font-medium text-ink-2">داشبورد مدیریتی — نمای زنده تولید</p>
        </div>

        <div className="space-y-5 p-5 md:p-8">
          {/* ردیف شاخص‌های کلیدی */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-3xl border border-line bg-bg p-4 md:p-5">
                <p className="text-xs text-ink-2 md:text-sm">{kpi.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{kpi.value}</p>
                <p className="mt-1 text-[11px] text-ink-2/80 md:text-xs">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            {/* نمودار میله‌ای تولید هفتگی — تک‌سری، بدون نیاز به راهنما */}
            <div className="rounded-3xl border border-line bg-bg p-5 lg:col-span-3 md:p-6">
              <p className="text-sm font-semibold">روند تولید هفتگی <span className="font-normal text-ink-2">(تعداد محصول)</span></p>
              <div className="mt-6 flex h-44 items-end justify-between gap-2 md:gap-3">
                {weeklyBars.map((bar) => (
                  <div key={bar.day} className="flex h-full flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-1 flex-col items-center justify-end gap-1.5">
                      {bar.label && <span className="text-xs font-semibold text-ink">{bar.label}</span>}
                      <div
                        className="w-full max-w-9 rounded-t bg-linear-to-t from-accent to-accent-3"
                        style={{ height: `${bar.height}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-ink-2 md:text-xs">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* آخرین رخدادهای رهگیری */}
            <div className="rounded-3xl border border-line bg-bg p-5 lg:col-span-2 md:p-6">
              <p className="text-sm font-semibold">آخرین رخدادهای رهگیری</p>
              <ul className="mt-4 space-y-3">
                {events.map((event) => {
                  const status = statusStyles[event.status]
                  return (
                    <li
                      key={event.code}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold" dir="ltr">
                          {event.code}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-ink-2">{event.stage}</p>
                      </div>
                      <span
                        className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium ${status.className}`}
                      >
                        <status.Icon className="size-3" strokeWidth={1.75} />
                        {status.label}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
