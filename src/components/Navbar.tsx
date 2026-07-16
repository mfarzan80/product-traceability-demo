import { motion } from 'framer-motion'
import { ScanBarcode } from 'lucide-react'

const links = [
  { href: '#features', label: 'قابلیت‌ها' },
  { href: '#how-it-works', label: 'مراحل اجرا' },
  { href: '#portfolio', label: 'نمونه‌کارها' },
  { href: '#faq', label: 'سوالات متداول' },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between rounded-full bg-dark/90 pe-2 ps-5 text-white shadow-[0_12px_40px_rgba(0,0,0,0.16)] backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid size-8 place-items-center rounded-full bg-linear-to-br from-accent to-accent-3">
            <ScanBarcode className="size-4" strokeWidth={1.75} />
          </span>
          <span className="hidden sm:inline">سامانه ردیابی محصول</span>
          <span className="sm:hidden">ردیابی محصول</span>
        </a>

        <ul className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors duration-250 hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#request"
          className="rounded-full bg-linear-to-l from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold transition-transform duration-250 hover:scale-[1.02]"
        >
          ثبت درخواست
        </a>
      </nav>
    </motion.header>
  )
}
