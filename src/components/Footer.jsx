import { SocialLinks } from './Common'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center">
        <p className="font-bold text-white">Rajeshwari | Java Developer</p>
        <p className="text-sm text-slate-400">Building skills. Solving problems. Creating solutions.</p>
        <SocialLinks />
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Rajeshwari D. All rights reserved.</p>
      </div>
    </footer>
  )
}
