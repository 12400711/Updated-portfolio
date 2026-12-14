import { motion, useScroll } from 'motion/react'
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { Github, Linkedin } from '../common/BrandIcons'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { navLinks, site } from '../../data/site'

const col = 'text-sm font-medium'
const link = 'group inline-flex min-h-10 items-center gap-1.5 text-sm text-muted transition-colors hover:text-text'
export function Footer() {
  const { scrollYProgress } = useScroll()
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <footer className="border-t border-line bg-bg2/50">
      <div className="wrap py-16 md:py-20">
        <Reveal className="grid items-end gap-8 border-b border-line pb-12 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-2xl text-[length:var(--text-h2)] font-semibold leading-[1.05]">Looking for a junior frontend developer?</h2>
            <p className="mt-4 max-w-lg text-muted">Open to junior frontend and React roles, and to freelance projects. I reply to every message.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row"><Button href="#contact">Get in touch</Button><Button href={`mailto:${site.email}`} variant="ghost"><Mail size={16} />Email me</Button></div>
        </Reveal>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Reveal>
            <p className="font-display text-xl font-bold tracking-[0.2em]">MOHEB YANI</p>
            <p className="mt-3 max-w-xs text-sm text-muted">React frontend developer building responsive, interactive web applications.</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-xs">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-hover opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-accent-hover" /></span>Open to opportunities
            </p>
          </Reveal>
          <Reveal delay={0.05}><nav aria-label="Footer"><h3 className={col}>Navigate</h3>
            <ul className="mt-3">{navLinks.map((l) => <li key={l.id}><a className={link} href={`#${l.id}`}>{l.label}</a></li>)}</ul></nav></Reveal>
          <Reveal delay={0.1}><h3 className={col}>Connect</h3>
            <ul className="mt-3">
              <li><a className={link} href={site.linkedin} {...ext}><Linkedin size={15} />LinkedIn<ArrowUpRight size={14} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /></a></li>
              <li><a className={link} href={site.github} {...ext}><Github size={15} />GitHub<ArrowUpRight size={14} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /></a></li>
              <li><a className={`${link} break-all`} href={`mailto:${site.email}`}><Mail size={15} className="shrink-0" />{site.email}</a></li>
              <li className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted"><MapPin size={15} />{site.location}</li>
            </ul></Reveal>
          <Reveal delay={0.15}><h3 className={col}>Built with</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{['React', 'TypeScript', 'Tailwind CSS', 'Motion'].map((t) => <li key={t} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">{t}</li>)}</ul></Reveal>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
          <p>© {new Date().getFullYear()} Moheb Yani. All rights reserved.</p>
          <a href="#home" aria-label="Back to top" className="group relative inline-flex size-12 shrink-0 items-center justify-center rounded-full text-text transition-colors hover:text-accent-hover">
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="24" cy="24" r="22" fill="none" stroke="var(--line)" strokeWidth="1.5" />
              <motion.circle cx="24" cy="24" r="22" fill="none" stroke="var(--color-accent-hover)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
            </svg>
            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
