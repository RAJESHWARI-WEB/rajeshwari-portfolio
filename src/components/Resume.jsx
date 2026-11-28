import { Download } from 'lucide-react'
import { profile } from '../data'

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-5">
      <div className="relative overflow-hidden rounded-3xl grad-bg p-px">
        <div className="rounded-3xl bg-panel px-8 py-14 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Want to Know More About My Experience?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">Explore my resume to learn more about my education, technical skills, internships, projects and achievements.</p>
          <a href={profile.resume} download="Rajeshwari_D_Resume.pdf" className="btn-primary mt-8"><Download size={18} /> Download My Resume</a>
        </div>
      </div>
    </section>
  )
}
