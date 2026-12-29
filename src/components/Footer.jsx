import { ArrowUp } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const links = [
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 py-8 sm:py-9 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#home"
            className="flex w-fit items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
            aria-label={`${personalInfo.name}, back to top`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-mono text-xs font-semibold text-white shadow-[0_6px_18px_rgba(99,102,241,0.28)]">
              HK
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">{personalInfo.name}</span>
              <span className="mt-0.5 block text-xs text-slate-400">{personalInfo.role}</span>
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-1 gap-y-1">
            {links.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="inline-flex min-h-10 items-center rounded-lg px-3 text-xs font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 motion-reduce:transition-none"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-4 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span>Built with React, Vite &amp; Tailwind CSS</span>
          <a
            href="#home"
            className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-lg text-xs font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 motion-reduce:transition-none"
          >
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
