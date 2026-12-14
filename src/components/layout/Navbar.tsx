import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import { useActiveSection, useScrolled } from '../../hooks/useActiveSection'
import { ease } from '../ui/Reveal'
import { ThemeToggle } from '../ui/ThemeToggle'

const ids = navLinks.map((l) => l.id)
export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  const scrolled = useScrolled()
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey); window.addEventListener('resize', onResize)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [open])

  // Close first, then scroll, so the scroll lock never fights the navigation.
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault(); setOpen(false)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    }, 80)
  }
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur-md' : 'border-b border-transparent'}`}>
        <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
          <a href="#home" className="font-display text-lg font-bold tracking-[0.2em]" onClick={open ? go('home') : undefined}>MOHEB</a>
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}
                  className={`relative block px-4 py-2 text-sm transition-colors ${active === l.id ? 'text-text' : 'text-muted hover:text-text'}`}>
                  {active === l.id && <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-accent-hover" transition={{ duration: 0.4, ease }} />}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="hidden min-h-10 items-center rounded-md bg-accent px-5 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex lg:inline-flex">Let&apos;s Talk</a>
            <button type="button" className="relative z-50 inline-flex size-12 items-center justify-center rounded-md border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent-hover" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-label="Menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-bg lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }}>
            <ul className="wrap flex min-h-full flex-col py-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.35, ease }}>
                  <a href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? 'true' : undefined}
                    className={`flex min-h-16 items-center justify-between border-b border-line font-display text-3xl ${active === l.id ? 'text-text' : 'text-muted'}`}>
                    {l.label}{active === l.id && <span aria-hidden className="size-2 rounded-full bg-accent-hover" />}
                  </a>
                </motion.li>
              ))}
              <li className="mt-auto pt-8">
                <a href="#contact" onClick={go('contact')} className="flex min-h-14 items-center justify-center rounded-md bg-accent text-base font-medium text-on-accent">Let&apos;s Talk</a>
                <p className="mt-4 text-center text-sm break-all text-muted">{site.email}</p>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
