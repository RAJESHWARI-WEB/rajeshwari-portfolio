import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-white/10 bg-ink/85 backdrop-blur-lg' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="text-lg font-extrabold text-white">Rajeshwari<span className="grad-text">.dev</span></a>
        <ul className="hidden gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`} className="text-sm font-medium text-slate-400 transition hover:text-cyan-300">{n}</a></li>
          ))}
        </ul>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-white/10 px-5 pb-4 lg:hidden">
          {nav.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-slate-300">{n}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
