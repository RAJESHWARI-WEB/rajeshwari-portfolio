import { useEffect, useState } from 'react'
import { Download, FolderGit2, Send, Coffee, Database, Leaf } from 'lucide-react'
import { profile, roles } from '../data'
import { SocialLinks } from './Common'

function useTyping(words) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) { setText(w.slice(0, text.length + 1)); if (text.length + 1 === w.length) setTimeout(() => setDel(true), 1200) }
      else { setText(w.slice(0, text.length - 1)); if (text.length - 1 === 0) { setDel(false); setI(i + 1) } }
    }, del ? 45 : 90)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

const chips = [
  { label: 'Java', Icon: Coffee, pos: 'left-0 top-10' },
  { label: 'Spring Boot', Icon: Leaf, pos: '-right-2 top-24 sm:right-0' },
  { label: 'MySQL', Icon: Database, pos: 'left-2 bottom-8' },
]

export default function Hero() {
  const typed = useTyping(roles)
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-2 lg:pt-40">
        <div>
          <p className="mb-3 font-mono text-sm text-cyan-300">Chennai, India · B.E. CSE · Class of 2027</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            Hi, I'm <span className="grad-text">Rajeshwari</span>
          </h1>
          <p className="mt-3 text-2xl font-bold text-slate-100 sm:text-3xl">Aspiring Java Developer</p>
          <p className="mt-3 h-8 font-mono text-lg text-slate-400"><span className="cursor">{typed}</span></p>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-400">
            I am a Computer Science and Engineering student passionate about Java development, backend technologies, databases and building practical software solutions. I enjoy solving problems, exploring new technologies and transforming ideas into functional applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary"><FolderGit2 size={18} /> View My Projects</a>
            <a href={profile.resume} download="Rajeshwari_D_Resume.pdf" className="btn-ghost"><Download size={18} /> Download Resume</a>
            <a href="#contact" className="btn-ghost"><Send size={18} /> Contact Me</a>
          </div>
          <div className="mt-8"><SocialLinks /></div>
        </div>

        <div className="relative mx-auto h-80 w-80 sm:h-[26rem] sm:w-[26rem]">
          <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-cyan-300/40" />
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 p-1">
            <img src={profile.photo} alt="Portrait of Rajeshwari" width="400" height="400" fetchpriority="high"
              className="h-full w-full rounded-full object-cover object-[50%_20%]" />
          </div>
          {chips.map(({ label, Icon, pos }, k) => (
            <div key={label} style={{ animationDelay: `${k * 1.2}s` }}
              className={`floaty glass absolute ${pos} flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white shadow-xl`}>
              <Icon size={16} className="text-cyan-300" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
