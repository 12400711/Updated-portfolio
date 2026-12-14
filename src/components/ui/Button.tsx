import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
interface Props { href: string; children: ReactNode; variant?: 'primary' | 'ghost'; external?: boolean; className?: string }
export function Button({ href, children, variant = 'primary', external, className = '' }: Props) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18 }), sy = useSpring(y, { stiffness: 220, damping: 18 })
  // Subtle magnetic pull, mouse only
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.18); y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  const reset = () => { x.set(0); y.set(0) }
  const base = 'group inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-sm font-medium transition-colors duration-200 w-full sm:w-auto'
  const style = variant === 'primary' ? 'bg-accent text-on-accent hover:bg-accent-hover' : 'border border-line text-text hover:border-accent-hover hover:bg-bg2'
  return (
    <motion.a href={href} className={`${base} ${style} ${className}`} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset} whileTap={{ scale: 0.96 }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </motion.a>
  )
}
