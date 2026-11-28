import { skills } from '../data'
import { SectionHeading } from './Common'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading title="Technical Skills" subtitle="Java development is my primary focus, backed by Spring Boot and MySQL." />
      <div className="grid gap-5 md:grid-cols-3">
        {skills.primary.map((s) => (
          <div key={s.name} className="rounded-2xl bg-gradient-to-br from-violet-500/60 via-blue-500/40 to-cyan-400/60 p-px">
            <div className="h-full rounded-2xl bg-panel p-7 transition hover:bg-panel/70">
              <h3 className="text-2xl font-extrabold text-white">{s.name}</h3>
              <p className="mt-1 text-sm text-cyan-300">{s.note}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {skills.groups.map((g) => (
          <div key={g.title} className="glass p-6">
            <h3 className="mb-4 font-bold text-white">{g.title}</h3>
            <div className="flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className="badge">{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
