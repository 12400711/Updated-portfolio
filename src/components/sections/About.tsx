import { Bot, GraduationCap, Layers, Medal, Users } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
const highlights = [
  { Icon: GraduationCap, text: 'Computer Science student at Modern Academy' },
  { Icon: Medal, text: 'Digital Egypt Pioneers Initiative (DEPI) graduate' },
  { Icon: Layers, text: 'Frontend development and React specialization' },
  { Icon: Users, text: 'Team collaboration and leadership experience' },
  { Icon: Bot, text: 'Interest in AI-powered applications' },
]
export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading title="A Little About Me" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="max-w-prose space-y-5 leading-relaxed text-muted">
            <Reveal><p className="text-lg text-text">I&apos;m Moheb Yani, a Computer Science student and Frontend Developer specializing in React.js.</p></Reveal>
            <Reveal delay={0.05}><p>I enjoy transforming ideas and designs into functional, responsive, and intuitive digital experiences.</p></Reveal>
            <Reveal delay={0.1}><p>Through my academic studies, professional training, freelance work, and collaborative projects, I&apos;ve developed practical experience in frontend development, API integration, component-based architecture, and building interactive web applications.</p></Reveal>
            <Reveal delay={0.15}><p>I&apos;m continuously improving my engineering skills and exploring the intersection between frontend development and Artificial Intelligence.</p></Reveal>
          </div>
          <ul className="divide-y divide-line self-start border-y border-line">
            {highlights.map(({ Icon, text }, i) => (
              <li key={text}><Reveal delay={i * 0.06} className="group flex items-center gap-4 py-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-line bg-bg2 text-accent-hover transition-colors group-hover:border-accent-hover"><Icon size={18} /></span>
                <span>{text}</span></Reveal></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
