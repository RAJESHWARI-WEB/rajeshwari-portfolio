import { GraduationCap, CalendarCheck, FolderGit2, Briefcase } from 'lucide-react'
import { SectionHeading } from './Common'

const stats = [
  { Icon: GraduationCap, label: 'B.E. Computer Science and Engineering' },
  { Icon: CalendarCheck, label: 'Graduation: 2027' },
  { Icon: FolderGit2, label: 'Multiple technical projects' },
  { Icon: Briefcase, label: 'Industry internship experience' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading title="About Me" />
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 leading-relaxed text-slate-400 lg:col-span-3">
          <p>I am Rajeshwari, a final-year B.E. Computer Science and Engineering student at RMD Engineering College.</p>
          <p>I have a strong interest in software development, particularly Java programming, backend development and database management.</p>
          <p>I have hands-on experience working on software development projects and AI-based applications. Through internships and technical projects, I have developed problem-solving abilities, technical knowledge and practical development experience.</p>
          <p>I am particularly interested in Java, Spring Boot, MySQL and developing real-world applications. I believe in continuous learning, adaptability and improving my technical skills through practical implementation.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
          {stats.map(({ Icon, label }) => (
            <div key={label} className="glass flex items-center gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl grad-bg text-white"><Icon size={20} /></span>
              <span className="font-semibold text-slate-100">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
