import { motion } from 'motion/react'
import { ease, Reveal } from './Reveal'
export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <motion.div className="mb-6 h-px w-full origin-left bg-gradient-to-r from-accent-hover via-line to-transparent"
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} />
      <h2 aria-label={title} className="max-w-3xl text-[length:var(--text-h2)] font-semibold leading-[1.05]">
        {title.split(' ').map((w, i) => (
          <span key={i} aria-hidden className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.05, ease }}>{w}</motion.span>
          </span>
        ))}
      </h2>
      {intro && <Reveal delay={0.1}><p className="mt-5 max-w-xl text-muted">{intro}</p></Reveal>}
    </div>
  )
}
