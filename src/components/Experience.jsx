import { experience, education } from '../data'
import { SectionHeading } from './Common'

function Timeline({ children }) {
  return <ol className="relative space-y-8 border-l border-white/15 pl-8">{children}</ol>
}
function Item({ children }) {
  return (
    <li className="relative">
      <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-ink grad-bg" />
      {children}
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading title="Internship Experience" />
      <Timeline>
        {experience.map((e) => (
          <Item key={e.company}>
            <div className="glass p-6">
              <h3 className="text-xl font-bold text-white">{e.role}</h3>
              <p className="font-semibold text-cyan-300">{e.company}</p>
              {e.period && <p className="text-sm text-slate-500">{e.period}</p>}
              <p className="mt-3 text-sm text-slate-300"><span className="font-semibold text-white">Project:</span> {e.project}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-400">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </Item>
        ))}
      </Timeline>

      <div className="mt-20" id="education">
        <SectionHeading title="Education" />
        <Timeline>
          {education.map((e) => (
            <Item key={e.title}>
              <div className="glass p-6">
                <h3 className="text-lg font-bold text-white">{e.title}</h3>
                <p className="text-cyan-300">{e.place}</p>
                <p className="text-sm text-slate-500">{e.period} · {e.extra}</p>
              </div>
            </Item>
          ))}
        </Timeline>
      </div>
    </section>
  )
}
