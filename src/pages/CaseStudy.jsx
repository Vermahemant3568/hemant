import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Clock3, ImagePlus, UserRound } from 'lucide-react'
import { projects } from '../data/portfolio'

const card = 'rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] sm:p-7'
const sectionLabel = 'mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <Navigate to="/" replace />
  const cs = project.caseStudy
  const index = projects.indexOf(project)
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <article className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-700"><ArrowLeft size={16} />Back to Projects</Link>
      <header className="pb-9 pt-8 sm:pt-11">
        <span className="rounded-full bg-indigo-50 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wide text-indigo-700">{project.category}</span>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-900 sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{project.shortDescription}</p>
      </header>

      <section aria-label="Project summary" className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)] sm:grid-cols-3 sm:p-5">
        {[[UserRound, 'Role', project.role], [Clock3, 'Duration', project.duration], [CalendarDays, 'Year', project.year]].map(([Icon, label, value]) => <div key={label} className="rounded-2xl bg-slate-50 p-4"><p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-slate-500"><Icon size={13} className="text-indigo-600" />{label}</p><p className="mt-2 text-sm font-semibold text-slate-900">{value}</p></div>)}
        <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-3"><p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Tech stack</p><div className="mt-2 flex flex-wrap gap-2">{project.techStack.map(tech => <span key={tech} className="rounded-full border border-indigo-100 bg-white px-2.5 py-1 font-mono text-[9px] text-indigo-800">{tech}</span>)}</div></div>
      </section>

      <section className="mt-5 flex min-h-52 flex-col items-center justify-center rounded-3xl border border-dashed border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-7 text-center sm:min-h-64">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white bg-white text-indigo-600 shadow-sm"><ImagePlus size={19} /></span>
        <h2 className="mt-4 text-sm font-semibold text-slate-800">Screenshots / Live Demo coming soon</h2><p className="mt-1 text-xs text-slate-500">A showcase frame ready for project visuals and links.</p>
      </section>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        <section className={card}><p className={sectionLabel}>01 / Problem</p><h2 className="text-lg font-bold">The challenge</h2><p className="mt-3 text-sm leading-7 text-slate-600">{cs.problem}</p></section>
        <section className={card}><p className={sectionLabel}>02 / Goal</p><h2 className="text-lg font-bold">What success looks like</h2><p className="mt-3 text-sm leading-7 text-slate-600">{cs.goal}</p></section>
      </div>

      <section className={`${card} mt-4`}><p className={sectionLabel}>03 / System design</p><h2 className="text-xl font-bold tracking-tight">Architecture &amp; System Design</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{cs.architecture}</p></section>

      <section className="mt-12"><p className={sectionLabel}>04 / Execution</p><h2 className="text-2xl font-bold tracking-tight">Process</h2>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">{cs.process.map((step, i) => <li key={step.step} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_rgba(15,23,42,0.06)]"><span className="font-mono text-[10px] text-indigo-600">STEP 0{i + 1}</span><h3 className="mt-2 font-semibold text-slate-900">{step.step}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p></li>)}</ol>
      </section>

      <section className="mt-12"><p className={sectionLabel}>05 / Impact</p><h2 className="text-2xl font-bold tracking-tight">Outcomes &amp; Impact</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{project.outcomes.map(outcome => <li key={outcome} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />{outcome}</li>)}</ul></section>

      <section className={`${card} mt-12 bg-indigo-50/60`}><p className={sectionLabel}>06 / Reflection</p><h2 className="text-lg font-bold">Key Learnings</h2><p className="mt-3 text-sm leading-7 text-slate-600">{cs.learnings}</p></section>

      <nav aria-label="Case study navigation" className="mt-12 grid gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
        {prev ? <Link to={`/case-study/${prev.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md"><span className="flex items-center gap-2 text-xs text-slate-500"><ArrowLeft size={13} />Previous Case Study</span><span className="mt-2 block text-sm font-semibold text-slate-800 group-hover:text-indigo-700">{prev.title}</span></Link> : <span />}
        {next ? <Link to={`/case-study/${next.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-200 hover:shadow-md"><span className="flex items-center justify-end gap-2 text-xs text-slate-500">Next Case Study<ArrowRight size={13} /></span><span className="mt-2 block text-sm font-semibold text-slate-800 group-hover:text-indigo-700">{next.title}<ArrowUpRight size={13} className="ml-1 inline" /></span></Link> : <span />}
      </nav>
    </article>
  </main>
}
