import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { timeline } from '../../data/experience'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  return (
    <section id="experience" className="section bg-bg2/60">
      <div className="wrap">
        <SectionHeading title="Experience & Education" />
        <ol ref={ref} className="relative ml-2 max-w-3xl border-l border-line">
          <motion.span aria-hidden className="absolute top-0 -left-px h-full w-0.5 origin-top bg-accent-hover" style={{ scaleY: scrollYProgress }} />
          {timeline.map((t, i) => (
            <li key={t.title} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
              <span aria-hidden className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-accent-hover ring-4 ring-bg2" />
              <Reveal delay={i * 0.05}>
                <p className="text-sm text-accent-hover">{t.period} · {t.kind}</p>
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{t.title}</h3>
                <p className="mt-1 text-muted">{t.org}{t.place ? ` – ${t.place}` : ''}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
