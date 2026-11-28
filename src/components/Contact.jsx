import {useRef, useState} from 'react'
import {Mail, Github, Linkedin, Loader2, CheckCircle2, AlertCircle} from 'lucide-react'
import {links} from '../data'
import {Reveal} from './ui'
const empty = {name:'', email:'', subject:'', message:'', website:''}
const fields = [['name','Name','text'],['email','Email','email'],['subject','Subject','text']]
export default function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [st, setSt] = useState('idle')
  const [why, setWhy] = useState('')
  const submitting = useRef(false)
  const change = e => setF({...f, [e.target.name]:e.target.value})
  async function submit(e) {
    e.preventDefault()
    if (st === 'loading' || submitting.current) return
    const er = {}
    if (!f.name.trim()) er.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = 'Enter a valid email address.'
    if (!f.subject.trim()) er.subject = 'Please add a subject.'
    if (f.message.trim().length < 10) er.message = 'Write at least 10 characters.'
    setErr(er)
    if (Object.keys(er).length) return setSt('idle')
    if (f.website) { setWhy(''); setSt('success'); setF(empty); return }
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setWhy('Web3Forms access key is not configured')
      return setSt('error')
    }
    submitting.current = true
    setWhy('')
    setSt('loading')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: f.name.trim(),
          email: f.email.trim(),
          replyto: f.email.trim(),
          from_name: 'Portfolio',
          subject: `[Portfolio] ${f.subject.trim()}`,
          message: f.message.trim(),
        }),
      })
      const d = await r.json().catch(() => ({}))
      if (!r.ok || d.success !== true) {
        setWhy(d.message || d.body?.message || d.error || `Web3Forms returned ${r.status}`)
        throw new Error('send failed')
      }
      setSt('success'); setF(empty)
    } catch {
      setSt('error'); setWhy(w => w || 'Could not reach Web3Forms')
    } finally {
      submitting.current = false
    }
  }
  const input = k => `mt-1 w-full rounded-lg border bg-ivory px-3 py-2.5 text-sm outline-none transition focus:border-navy ${err[k] ? 'border-red-700' : 'border-line'}`
  const ext = {target:'_blank', rel:'noopener noreferrer'}
  return (
    <section id="contact" className="sec grid gap-12 md:grid-cols-2">
      <Reveal>
        <h2 className="text-3xl md:text-4xl">Let’s Build Something Together</h2>
        <p className="mt-4 max-w-md leading-relaxed text-muted">Have an opportunity, project idea, or collaboration in mind? Feel free to get in touch.</p>
        <ul className="mt-6 space-y-3 text-sm">
          <li><a className="flex items-center gap-3 hover:text-navy" href={`mailto:${links.email}`}><Mail size={18}/>{links.email}</a></li>
          <li><a className="flex items-center gap-3 break-all hover:text-navy" href={links.linkedin} {...ext}><Linkedin size={18} className="shrink-0"/>{links.linkedin.replace('https://www.', '')}</a></li>
          <li><a className="flex items-center gap-3 hover:text-navy" href={links.github} {...ext}><Github size={18}/>{links.github.replace('https://', '')}</a></li>
        </ul>
      </Reveal>
      <Reveal delay={.1}>
        <form onSubmit={submit} noValidate className="card space-y-4 p-5 sm:p-6">
          {fields.map(([k, l, t]) => (
            <div key={k}>
              <label htmlFor={k} className="text-sm font-medium">{l}</label>
              <input id={k} name={k} type={t} value={f[k]} onChange={change} className={input(k)} aria-invalid={!!err[k]} autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'}/>
              {err[k] && <p className="mt-1 text-xs text-red-700">{err[k]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={5} value={f.message} onChange={change} className={input('message')} aria-invalid={!!err.message}/>
            {err.message && <p className="mt-1 text-xs text-red-700">{err.message}</p>}
          </div>
          <input name="website" value={f.website} onChange={change} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0"/>
          <button type="submit" disabled={st === 'loading'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
            {st === 'loading' ? <><Loader2 size={16} className="animate-spin"/>Sending…</> : 'Send Message'}
          </button>
          <div aria-live="polite">
            {st === 'success' && <p className="flex items-center gap-2 text-sm text-navy"><CheckCircle2 size={16}/>Message sent. I’ll reply to your email soon.</p>}
            {st === 'error' && <p className="flex items-center gap-2 text-sm text-red-700"><AlertCircle size={16}/>Message not sent. Try again, or email {links.email} directly.{why && <span className="block text-xs">Reason: {why}</span>}</p>}
          </div>
        </form>
      </Reveal>
    </section>
  )
}
