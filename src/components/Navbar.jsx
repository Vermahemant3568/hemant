import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <nav aria-label="Main navigation" className="mx-auto flex h-[62px] max-w-6xl items-center justify-between rounded-full border border-slate-200/80 bg-white/80 px-4 shadow-sm backdrop-blur-md sm:px-6">
        <a href="#about" className="flex items-center gap-2.5" aria-label="Hemant Kumar home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 font-mono text-xs font-medium text-white">HK</span>
          <span className="text-sm font-semibold tracking-tight text-slate-900">Hemant Kumar</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(link => <a key={link.id} href={`#${link.id}`} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">{link.label}</a>)}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />Available</span>
        </div>
        <button type="button" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 md:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </nav>
      {open && <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white p-3 shadow-lg md:hidden">
        {links.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">{link.label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white">Let’s talk <ArrowUpRight size={15} /></a>
      </div>}
    </header>
  )
}
