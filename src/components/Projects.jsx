import { Github, ShieldCheck, Sprout, CheckCircle2 } from 'lucide-react'
import { projects } from '../data'
import { SectionHeading } from './Common'

const icons = [ShieldCheck, Sprout]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading title="Featured Projects" subtitle="Two AI projects that show how I approach real problems." />
      <div className="space-y-8">
        {projects.map((p, idx) => {
          const Icon = icons[idx]
          return (
            <article key={p.name} className="glass grid overflow-hidden lg:grid-cols-5">
              <div className={`relative grid min-h-48 place-items-center bg-gradient-to-br ${p.gradient} lg:col-span-2`}>
                <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="relative text-center">
                  <Icon size={64} className="mx-auto text-white" strokeWidth={1.4} />
                  <p className="mt-3 text-xl font-extrabold text-white">{p.name}</p>
                </div>
              </div>
              <div className="p-7 lg:col-span-3">
                <h3 className="text-2xl font-extrabold text-white">{p.name}</h3>
                <p className="mt-1 text-sm font-semibold text-cyan-300">{p.category}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="badge">{t}</span>)}</div>
                <p className="mt-4 leading-relaxed text-slate-400">{p.description}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-violet-400" />{f}</li>
                  ))}
                </ul>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6"><Github size={18} /> View Project</a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
