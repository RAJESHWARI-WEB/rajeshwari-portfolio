import { useState } from 'react'
import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data'
import { SectionHeading } from './Common'

const filters = ['All', ...new Set(certifications.map((c) => c.category))]

export default function Certifications() {
  const [f, setF] = useState('All')
  const list = certifications.filter((c) => f === 'All' || c.category === f)
  return (
    <section id="certifications" className="section">
      <SectionHeading title="Certifications" />
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter certifications">
        {filters.map((x) => (
          <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${f === x ? 'grad-bg text-white' : 'border border-white/15 text-slate-300 hover:border-cyan-300/60'}`}>{x}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {list.map((c) => (
          <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="glass group block p-6 transition hover:-translate-y-1 hover:border-cyan-300/50">
            <Award className="text-violet-400" size={30} />
            <h3 className="mt-4 text-lg font-bold text-white">{c.name}</h3>
            <p className="text-sm text-slate-400">{c.provider}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300">View certificate <ExternalLink size={14} /></span>
          </a>
        ))}
      </div>
    </section>
  )
}
