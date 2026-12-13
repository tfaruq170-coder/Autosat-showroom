import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { rise } from '@/lib/motion'
export default function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} variants={rise} initial="hidden" whileInView="show"
      viewport={{ once: true, margin: '-80px' }} transition={{ delay }}>{children}</motion.div>
  )
}
