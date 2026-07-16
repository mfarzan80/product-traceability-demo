import { ScanBarcode, Mail, Phone } from 'lucide-react'

const footerLinks = [
  { href: '#features', label: 'قابلیت‌ها' },
  { href: '#how-it-works', label: 'مراحل اجرا' },
  { href: '#portfolio', label: 'نمونه‌کارها' },
  { href: '#faq', label: 'سوالات متداول' },
  { href: '#request', label: 'ثبت درخواست' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-4 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm text-center md:text-start">
          <a href="#top" className="inline-flex items-center gap-2 font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-accent to-accent-3 text-white">
              <ScanBarcode className="size-4.5" strokeWidth={1.75} />
            </span>
            سامانه جامع ردیابی محصول
          </a>
          <p className="mt-4 text-[15px] leading-[1.9] text-ink-2">
            دیجیتالی‌سازی فرآیندهای تولید، انبارداری و کنترل کیفیت؛ اختصاصی برای هر واحد صنعتی و
            تولیدی.
          </p>
        </div>

        <nav aria-label="پیوندهای فوتر">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] text-ink-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors duration-250 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* TODO: اطلاعات تماس واقعی خود را جایگزین کنید */}
        <div className="space-y-3 text-[15px] text-ink-2">
          <p className="flex items-center gap-2.5">
            <Phone className="size-4.5 text-accent" strokeWidth={1.75} />
            <span dir="ltr">۰۹۱۲ ۰۰۰ ۰۰۰۰</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="size-4.5 text-accent" strokeWidth={1.75} />
            <span dir="ltr">email@example.com</span>
          </p>
        </div>
      </div>

      <p className="mt-12 text-center text-sm text-ink-2/70">
        © ۱۴۰۵ — تمامی حقوق محفوظ است.
      </p>
    </footer>
  )
}
