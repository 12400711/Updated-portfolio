import { useState } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { Github } from '../common/BrandIcons'
import { motion } from 'motion/react'
import { projects } from '../../data/projects'
import { ProjectVisual } from '../common/ProjectVisual'
import { ease } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import type { Project } from '../../types'

const techRole: Record<string, string> = {
  React: 'Component-based UI', TypeScript: 'Typed props and data models', 'Tailwind CSS': 'Responsive utility-first styling',
  'Data Visualization': 'Charts for exploring risk patterns', 'Machine Learning Integration': 'Presenting model output from the AI team',
  HTML: 'Page structure', CSS: 'Layout and styling', JavaScript: 'Interaction and logic', 'REST APIs': 'Fetching and integrating data', 'React Router': 'Client-side routing',
}
const linkCls = 'inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm transition-colors'
function ProjectLink({ href, label, Icon }: { href: string | null; label: string; Icon: typeof Github }) {
  if (!href) return <span aria-disabled className={`${linkCls} cursor-not-allowed border-line/60 text-muted/60`}><Icon size={16} />{label} · coming soon</span>
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkCls} border-line hover:border-accent-hover hover:bg-accent/20`}><Icon size={16} />{label}</a>
}
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h5 className="mb-3 text-sm font-medium">{title}</h5>{children}</div>
}
function Dots({ items }: { items: string[] }) {
  return <ul className="space-y-2 text-sm text-muted">{items.map((c) => <li key={c} className="flex gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent-hover" />{c}</li>)}</ul>
}
function Details({ p, open }: { p: Project; open: boolean }) {
  return (
    <div id={`details-${p.id}`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
      <div className="overflow-hidden" inert={!open}>
        <div className="mt-6 space-y-8 rounded-lg border border-line bg-bg2/60 p-5 sm:p-6">
          <dl className="grid gap-4 sm:grid-cols-3">
            {[['Context', p.context], ['Team', p.team], ['My role', p.role]].map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>)}
          </dl>
          <div className="grid gap-6 sm:grid-cols-2">{p.groups.map((g) => <Block key={g.title} title={g.title}><Dots items={g.items} /></Block>)}</div>
          {p.collaboration && <Block title="Where my work fits"><ul className="space-y-2">{p.collaboration.map((c, i) => (
            <li key={c.who} className={`rounded-md border px-4 py-3 text-sm ${i === p.collaboration!.length - 1 ? 'border-accent-hover bg-accent/20' : 'border-line'}`}><span className="font-medium">{c.who}</span><span className="text-muted"> · {c.what}</span></li>))}</ul></Block>}
          <Block title="Technology and how it was used"><ul className="grid gap-2 sm:grid-cols-2">{p.tech.map((t) => <li key={t} className="rounded-md border border-line px-4 py-3 text-sm"><span className="font-medium">{t}</span><span className="block text-muted">{techRole[t] ?? ''}</span></li>)}</ul></Block>
          {p.features && <Block title="Key features"><Dots items={p.features} /></Block>}
          {p.challenges && <Block title="Challenges and solutions"><Dots items={p.challenges} /></Block>}
          {p.outcome && <Block title="Outcome"><p className="text-sm text-muted">{p.outcome}</p></Block>}
        </div>
      </div>
    </div>
  )
}
function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.article className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -100px 0px' }} transition={{ duration: 0.8, ease }}>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}><ProjectVisual kind={p.visual} /></div>
      <div className="min-w-0 lg:col-span-5">
        <p className="text-sm text-accent-hover">{p.kicker}</p>
        <h3 className="mt-3 text-2xl leading-tight font-semibold sm:text-3xl">{p.title}</h3>
        <p className="mt-4 text-muted">{p.overview}</p>
        {p.note && <p className="mt-4 border-l-2 border-accent-hover pl-4 text-sm">{p.note}</p>}
        <h4 className="mt-6 text-sm font-medium">My contribution</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted">{p.contribution.map((c) => <li key={c} className="flex gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent-hover" />{c}</li>)}</ul>
        <ul className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-md bg-accent/25 px-3 py-1 text-xs">{t}</li>)}</ul>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ProjectLink href={p.liveUrl} label="Live Demo" Icon={ExternalLink} />
          <ProjectLink href={p.githubUrl} label="GitHub" Icon={Github} />
        </div>
        <button type="button" aria-expanded={open} aria-controls={`details-${p.id}`} onClick={() => setOpen((o) => !o)}
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-accent-hover hover:text-text">
          {open ? 'Hide details' : 'View full details'}<ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        <Details p={p} open={open} />
      </div>
    </motion.article>
  )
}
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHeading title="Featured Projects" intro="Collaborative and personal work, with my role in each stated plainly." />
        <div className="space-y-20 md:space-y-28">{projects.map((p, i) => <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />)}</div>
      </div>
    </section>
  )
}
