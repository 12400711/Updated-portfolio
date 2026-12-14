import { skillGroups } from '../../data/skills'
const items = [...skillGroups[0].items, ...skillGroups[1].items]
export function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]" aria-label="Technologies I work with" role="group">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {items.map((t) => <li key={t} className="flex items-center font-display text-lg text-muted"><span className="px-6 whitespace-nowrap">{t}</span><span aria-hidden className="size-1.5 rotate-45 bg-accent-hover" /></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
