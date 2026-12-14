import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CheckCircle2, Copy, Loader2, Mail, MapPin, Send, TriangleAlert } from 'lucide-react'
import { Github, Linkedin } from '../common/BrandIcons'
import { site } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type Fields = { name: string; email: string; subject: string; message: string }
type Status = 'idle' | 'loading' | 'success' | 'error'
const empty: Fields = { name: '', email: '', subject: '', message: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
function validate(v: Fields): Partial<Fields> {
  const e: Partial<Fields> = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailRe.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}
const input = 'mt-2 block min-h-12 w-full rounded-md border bg-bg2 px-4 py-3 text-text placeholder:text-muted/60 transition-colors focus:border-accent-hover focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent-hover)_30%,transparent)] focus:outline-none'
const env = import.meta.env

export function Contact() {
  const [v, setV] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  const [detail, setDetail] = useState('') // shown only in `npm run dev`
  const [trap, setTrap] = useState('') // honeypot: real visitors never fill this
  const copy = async () => { try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard unavailable */ } }
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (trap) { setStatus('success'); setV(empty); return }
    const errs = validate(v); setErrors(errs)
    if (Object.keys(errs).length) return
    const { VITE_EMAILJS_SERVICE_ID: s, VITE_EMAILJS_TEMPLATE_ID: t, VITE_EMAILJS_PUBLIC_KEY: k } = env
    if (!s || !t || !k) { setDetail(`Empty or missing in .env: ${Object.entries({ VITE_EMAILJS_SERVICE_ID: s, VITE_EMAILJS_TEMPLATE_ID: t, VITE_EMAILJS_PUBLIC_KEY: k }).filter(([, v]) => !v).map(([n]) => n).join(', ')}. Restart npm run dev after editing .env.`); setStatus('error'); return }
    setStatus('loading'); setDetail('')
    try {
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(s, t, { from_name: v.name, reply_to: v.email, subject: v.subject, message: v.message }, { publicKey: k })
      setStatus('success'); setV(empty)
    } catch (err) {
      console.error('EmailJS error:', err)
      const d = err as { status?: number; text?: string }
      setDetail(d?.text ? `${d.status ?? ''} ${d.text}`.trim() : 'Network error or unknown failure (see browser console).')
      setStatus('error')
    }
  }
  const links = [
    { Icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { Icon: Linkedin, label: 'LinkedIn', href: site.linkedin },
    { Icon: Github, label: 'GitHub', href: site.github },
  ]
  const field = (k: keyof Fields, label: string, type = 'text') => (
    <div>
      <label htmlFor={k} className="text-sm">{label}</label>
      <input id={k} name={k} type={type} value={v[k]} onChange={set(k)} autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={`${input} ${errors[k] ? 'border-danger' : 'border-line'}`} />
      {errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm text-danger">{errors[k]}</p>}
    </div>
  )
  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading title="Have a Project in Mind? Let's Build Something Great." />
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-muted"><MapPin size={18} className="text-accent-hover" />{site.location}</li>
            {links.map(({ Icon, label, href }) => (
              <li key={label} className="flex items-center gap-2"><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex min-h-11 items-center gap-3 break-all text-muted transition-colors hover:text-text"><Icon size={18} className="shrink-0 text-accent-hover" />{label}</a>{label === site.email && <button type="button" onClick={copy} aria-label="Copy email address" className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent-hover hover:text-text">{copied ? <Check size={16} className="text-accent-hover" /> : <Copy size={16} />}</button>}<span role="status" className="sr-only">{copied ? 'Email copied' : ''}</span></li>
            ))}
          </ul>
        </div>
        <Reveal>
          <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-lg border border-line bg-bg2/60 p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">{field('name', 'Name')}{field('email', 'Email', 'email')}</div>
            {field('subject', 'Subject')}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-px opacity-0" />
            <div>
              <label htmlFor="message" className="text-sm">Message</label>
              <textarea id="message" name="message" rows={6} value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined}
                className={`${input} resize-y ${errors.message ? 'border-danger' : 'border-line'}`} />
              {errors.message && <p id="message-err" className="mt-1.5 text-sm text-danger">{errors.message}</p>}
            </div>
            <motion.button type="submit" disabled={status === 'loading'} whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-70 sm:w-auto">
              {status === 'loading' ? <><Loader2 size={16} className="animate-spin" />Sending…</> : <>Send Message <Send size={16} /></>}
            </motion.button>
            <div role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status === 'success' && <motion.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-sm"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-hover" />Thanks, your message was sent. I&apos;ll reply soon.</motion.p>}
                {status === 'error' && <motion.p key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-sm text-danger"><TriangleAlert size={18} className="mt-0.5 shrink-0" /><span>The message couldn&apos;t be sent from here. Please email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> directly.{import.meta.env.DEV && detail && <span className="mt-1 block font-mono text-xs opacity-80">Dev info: {detail}</span>}</span></motion.p>}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}