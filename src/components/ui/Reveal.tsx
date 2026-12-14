import type { ReactNode } from 'react'
import { motion } from 'motion/react'
export const ease = [0.22, 1, 0.36, 1] as const
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </motion.div>
  )
}
