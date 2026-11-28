import { useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Code2, Send } from 'lucide-react'
import { profile } from '../data'
import { SectionHeading } from './Common'

// To use a real form service (e.g. Formspree), set this to your endpoint URL.
// While empty, the form opens the visitor's email app (mailto fallback).
const FORM_ENDPOINT = ''

const info = [
  { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { Icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { Icon: MapPin, label: profile.location },
  { Icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
  { Icon: Github, label: 'GitHub', href: profile.github },
  { Icon: Code2, label: 'Skillrack', href: profile.skillrack },
]

const field = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-300/60 focus:outline-none'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
        if (!r.ok) throw new Error()
        setStatus('Message sent. Thank you!'); e.target.reset()
      } catch { setStatus(`Could not send. Please email ${profile.email} directly.`) }
      return
    }
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`
    setStatus('Opening your email app…')
  }
  return (
    <section id="contact" className="section">
      <SectionHeading title="Let's Connect and Build Something Great!"
        subtitle="I am actively looking for software development opportunities where I can apply my technical knowledge, learn from experienced professionals and contribute to meaningful projects." />
      <div className="grid gap-8 lg:grid-cols-2">
        <ul className="space-y-3">
          {info.map(({ Icon, label, href }) => {
            const inner = (<><span className="grid h-10 w-10 place-items-center rounded-lg grad-bg text-white"><Icon size={18} /></span><span className="break-all text-slate-200">{label}</span></>)
            return (
              <li key={label}>
                {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="glass flex items-center gap-4 p-3 transition hover:border-cyan-300/50">{inner}</a>
                  : <div className="glass flex items-center gap-4 p-3">{inner}</div>}
              </li>
            )
          })}
        </ul>
        <form onSubmit={onSubmit} className="glass space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">Name<input name="name" required className={`${field} mt-1`} placeholder="Your name" /></label>
            <label className="block text-sm">Email<input name="email" type="email" required className={`${field} mt-1`} placeholder="you@example.com" /></label>
          </div>
          <label className="block text-sm">Subject<input name="subject" required className={`${field} mt-1`} placeholder="What is this about?" /></label>
          <label className="block text-sm">Message<textarea name="message" rows="5" required className={`${field} mt-1`} placeholder="Write your message" /></label>
          <button type="submit" className="btn-primary"><Send size={18} /> Send Message</button>
          <p role="status" className="text-sm text-cyan-300">{status}</p>
        </form>
      </div>
    </section>
  )
}
