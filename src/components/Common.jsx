import { Github, Linkedin, Code2, Mail } from 'lucide-react'
import { profile } from '../data'

export const socials = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Skillrack', href: profile.skillrack, Icon: Code2 },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export function SocialLinks({ size = 20 }) {
  return (
    <div className="flex items-center gap-3">
      {socials.map(({ label, href, Icon }) => (
        <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer"
          aria-label={label} title={label}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-cyan-300">
          <Icon size={size} />
        </a>
      ))}
    </div>
  )
}

export function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      <div className="mt-3 h-1 w-16 rounded-full grad-bg" />
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
    </div>
  )
}
