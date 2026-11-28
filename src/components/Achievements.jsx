import { Trophy } from 'lucide-react'
import { achievements } from '../data'
import { SectionHeading } from './Common'

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeading title="Achievements" />
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((a) => (
          <div key={a.title} className="glass p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl grad-bg text-white"><Trophy size={22} /></span>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-bold text-cyan-300">{a.badge}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{a.title}</h3>
            <p className="mt-1 text-sm font-semibold text-violet-300">{a.project}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
