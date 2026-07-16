import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type FadeUpProps = {
  children: ReactNode
  delay?: number
  className?: string
}

/** انیمیشن ورود استاندارد سایت: محو + حرکت به بالا، فقط یک‌بار هنگام ورود به دید */
export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
