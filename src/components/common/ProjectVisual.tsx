import type { Project } from '../../types'
// Abstract CSS placeholders: no fake screenshots. Swap for real images when available.
const bar = 'rounded-sm bg-accent transition-colors duration-500 group-hover:bg-accent-hover'
export function ProjectVisual({ kind }: { kind: Project['visual'] }) {
  return (
    <div aria-hidden className="relative flex aspect-[16/11] flex-col overflow-hidden rounded-lg border border-line bg-bg2">
      <div className="relative z-10 flex items-center gap-2 border-b border-line px-4 py-2.5"><span className="size-2 rounded-full bg-ink/20" /><span className="size-2 rounded-full bg-ink/20" /><span className="size-2 rounded-full bg-accent-hover" /><span className="ml-2 font-mono text-[11px] text-muted">preview · placeholder</span></div>
      <div className="absolute -top-20 -right-20 size-64 rounded-full bg-accent/25 blur-[90px]" />
      <div className="relative min-h-0 flex-1 p-4 sm:p-6"><div className="relative h-full origin-center transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {kind === 'dashboard' && (
          <div className="grid h-full grid-cols-3 grid-rows-[auto_1fr] gap-3">
            {[0, 1, 2].map((i) => <div key={i} className="rounded-md border border-line bg-bg/70 p-3"><div className="h-1.5 w-8 rounded bg-ink/20" /><div className="mt-3 h-3 w-12 rounded bg-ink/50" /></div>)}
            <div className="col-span-2 rounded-md border border-line bg-bg/70 p-3">
              <svg viewBox="0 0 200 80" className="size-full" preserveAspectRatio="none"><path d="M0 62 L30 52 L60 56 L90 34 L120 40 L150 20 L200 12" fill="none" stroke="var(--color-accent-hover)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><path d="M0 70 L40 66 L80 60 L120 58 L160 50 L200 46" fill="none" stroke="var(--ink)" strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" /></svg>
            </div>
            <div className="flex items-end gap-1.5 rounded-md border border-line bg-bg/70 p-3">{[45, 70, 35, 85, 55].map((h, i) => <span key={i} className={`flex-1 ${bar}`} style={{ height: `${h}%` }} />)}</div>
          </div>
        )}
        {kind === 'store' && (
          <div className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between rounded-md border border-line bg-bg/70 px-3 py-2"><div className="h-2 w-16 rounded bg-ink/40" /><div className="flex gap-2"><span className="size-4 rounded-full bg-ink/15" /><span className="size-4 rounded-full bg-accent" /></div></div>
            <div className="grid flex-1 grid-cols-3 gap-3">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="flex flex-col gap-2 rounded-md border border-line bg-bg/70 p-2"><div className={`flex-1 ${i % 3 === 0 ? 'bg-accent' : 'bg-ink/10'} rounded-sm`} /><div className="h-1.5 w-3/4 rounded bg-ink/30" /><div className="h-1.5 w-1/3 rounded bg-accent-hover" /></div>)}</div>
          </div>
        )}
        {kind === 'components' && (
          <div className="grid h-full grid-cols-[1fr_2fr] gap-3">
            <div className="flex flex-col gap-2 rounded-md border border-line bg-bg/70 p-3">{[70, 50, 60, 40].map((w, i) => <div key={i} className={`h-2 rounded ${i === 0 ? 'bg-accent-hover' : 'bg-ink/20'}`} style={{ width: `${w}%` }} />)}</div>
            <div className="grid grid-rows-[auto_1fr] gap-3"><div className="rounded-md border border-dashed border-accent-hover p-3"><div className="h-2 w-1/2 rounded bg-ink/40" /></div><div className="grid grid-cols-2 gap-3"><div className="rounded-md border border-line bg-bg/70" /><div className="rounded-md border border-dashed border-line" /></div></div>
          </div>
        )}
      </div>
      </div>
    </div>
  )
}
