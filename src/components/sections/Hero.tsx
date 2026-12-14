import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { Portrait } from '../common/Portrait'
import { Button } from '../ui/Button'
import { ease } from '../ui/Reveal'
import { site } from '../../data/site'

const headline = 'Building Digital Experiences That Make an Impact.'.split(' ')
const code = ['export function Hero() {', '  return (', '    <Portrait />', '  )', '}']

export function Hero() {
  const reduce = useReducedMotion()
  const canParallax = !reduce && typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, canParallax ? -48 : 0])
  const fade = useTransform(scrollY, [0, 520], [1, reduce ? 1 : 0.2])
  const lift = useTransform(scrollY, [0, 520], [0, reduce ? 0 : -30])
  const cvHref = site.cvUrl || `mailto:${site.email}?subject=CV%20request`
  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden pt-24 pb-20">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />
      <div aria-hidden className="drift pointer-events-none absolute -top-32 -left-24 -z-10 size-[28rem] rounded-full bg-accent/30 blur-[120px] md:size-[40rem]" />
      <div aria-hidden className="drift pointer-events-none absolute -right-32 bottom-0 -z-10 size-72 rounded-full bg-accent/20 blur-[110px] [animation-delay:-9s]" />
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div className="min-w-0" style={{ opacity: fade, y: lift }}>
          <motion.p className="font-display text-xs tracking-[0.22em] text-muted sm:text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease }}>
            HELLO, I&apos;M MOHEB YANI
          </motion.p>
          <h1 aria-label={headline.join(' ')} className="mt-6 max-w-[14ch] text-[length:var(--text-hero)] font-semibold leading-[0.98] md:max-w-none lg:max-w-[12ch]">
            {headline.map((w, i) => (
              <span key={i} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8, ease }}>
            I&apos;m a React Frontend Developer focused on creating responsive, interactive, and user-friendly web applications with modern frontend technologies.
          </motion.p>
          <motion.div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9, ease }}>
            <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-accent-hover" />Cairo, Egypt</span>
            <span className="inline-flex items-center gap-2"><span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-hover opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-accent-hover" /></span>Open to Junior Frontend Opportunities</span>
          </motion.div>
          <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1, ease }}>
            <Button href="#projects">Explore My Work <ArrowDown size={16} /></Button>
            <Button href={cvHref} variant="ghost">Download CV <Download size={16} /></Button>
          </motion.div>
        </motion.div>

        <motion.div style={{ y }} className="relative mx-auto mb-10 w-full max-w-xs sm:max-w-sm lg:mb-0 lg:max-w-md" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease }}>
          <Portrait />
          <motion.div aria-hidden className="absolute -bottom-8 -left-3 z-10 w-[88%] overflow-hidden rounded-lg border border-line bg-bg2 shadow-2xl shadow-black/30 sm:-left-10" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1, ease }}>
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <span className="size-2 rounded-full bg-ink/20" /><span className="size-2 rounded-full bg-ink/20" /><span className="size-2 rounded-full bg-accent-hover" />
              <span className="ml-2 font-mono text-[11px] text-muted">Hero.tsx</span>
            </div>
            <pre className="overflow-hidden px-3 py-3 font-mono text-[11px] leading-5 text-muted sm:text-xs">
              {code.map((l, i) => (
                <motion.div key={i} className="whitespace-pre" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.1, duration: 0.4, ease }}>
                  <span className="mr-3 inline-block w-2 text-right text-ink/20">{i + 1}</span>{l}{i === code.length - 1 && <span className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-accent-hover" />}
                </motion.div>
              ))}
            </pre>
          </motion.div>
          {['React', 'TypeScript', 'Tailwind'].map((t, i) => (
            <span key={t} aria-hidden className="drift absolute hidden rounded-md border border-line bg-bg px-3 py-1.5 font-mono text-xs text-text sm:block"
              style={{ animationDelay: `${-i * 5}s`, ...[{ top: '14%', right: '-1.25rem' }, { top: '46%', left: '-2.5rem' }, { top: '70%', right: '-1.5rem' }][i] }}>{t}</span>
          ))}
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex">
        Scroll<span className="relative h-10 w-px overflow-hidden bg-line"><motion.span className="absolute inset-x-0 top-0 h-4 bg-accent-hover" animate={{ y: [-16, 40] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} /></span>
      </a>
    </section>
  )
}
