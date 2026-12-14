import { Code2, Cpu, Sparkles, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { skillGroups } from '../../data/skills'
import { spot } from '../../hooks/useSpotlight'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
const icons = { frontend: Code2, tools: Wrench, code: Cpu, practice: Sparkles }
const chip = { h: { opacity: 0, y: 10 }, s: { opacity: 1, y: 0 } }
export function Skills() {
  return (
    <section id="skills" className="section bg-bg2/60">
      <div className="wrap">
        <SectionHeading title="Technical Skills" intro="The tools and practices I use to turn designs into working interfaces." />
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon]
            return (
              <li key={g.title}><Reveal delay={(i % 2) * 0.1} className="h-full"><div onPointerMove={spot} className="spot group h-full rounded-lg border border-line bg-bg p-6 transition-colors duration-300 hover:border-accent-hover sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-md bg-accent text-on-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"><Icon size={20} /></span>
                  <div><h3 className="text-xl font-semibold">{g.title}</h3><p className="text-sm text-muted">{g.blurb}</p></div>
                </div>
                <motion.ul className="mt-6 flex flex-wrap gap-2" initial="h" whileInView="s" viewport={{ once: true }} transition={{ staggerChildren: 0.045, delayChildren: 0.15 }}>
                  {g.items.map((s) => <motion.li key={s} variants={chip} className="rounded-md border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent-hover hover:bg-accent/20 hover:text-text">{s}</motion.li>)}
                </motion.ul>
              </div></Reveal></li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
