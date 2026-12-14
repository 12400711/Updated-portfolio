import { useEffect, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { site } from '../../data/site'
import { ease } from '../ui/Reveal'

function useCairoTime() {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' })
    const tick = () => setT(f.format(new Date())); tick()
    const id = window.setInterval(tick, 30000); return () => window.clearInterval(id)
  }, [])
  return t
}
export function Portrait() {
  const reduce = useReducedMotion()
  const time = useCairoTime()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 140, damping: 20 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const corner = 'absolute size-5 border-accent-hover'
  return (
    <motion.div className="relative" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0) }}>
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 w-[122%] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 100 100" className="spin-slow w-full"><circle cx="50" cy="50" r="49" fill="none" stroke="var(--ink)" strokeOpacity=".16" strokeDasharray="0.6 2.4" strokeWidth="0.4" /></svg>
      </div>
      <div aria-hidden className="absolute inset-6 -z-10 rounded-full bg-accent/40 blur-[70px]" />
      <motion.figure className="relative m-0 aspect-[4/5] overflow-hidden rounded-lg border border-line bg-bg2"
        initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1, delay: 0.3, ease }}>
        {site.photo ? (
          <img src={site.photo} alt="Portrait of Moheb Yani" width={800} height={1000} fetchPriority="high" decoding="async" className="size-full object-cover" />
        ) : (
          <div aria-hidden className="grain relative flex size-full items-center justify-center">
            <span className="font-display text-[8rem] leading-none font-bold tracking-tighter text-ink/10 sm:text-[10rem]">MY</span>
          </div>
        )}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-md border border-line bg-bg/80 px-2.5 py-1 font-mono text-[11px] text-text">
          <MapPin size={12} className="text-accent-hover" />Cairo{time && <span className="text-muted"> · {time}</span>}
        </span>
        <span aria-hidden className={`${corner} top-3 right-3 border-t border-r`} /><span aria-hidden className={`${corner} right-3 bottom-3 border-r border-b`} />
      </motion.figure>
    </motion.div>
  )
}
