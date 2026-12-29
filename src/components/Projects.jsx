import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, HeartPulse, WandSparkles } from 'lucide-react'
import { projects } from '../data/portfolio'
import StoneflowImageSlot from './StoneflowImageSlot'
import StoneflowMark from './StoneflowMark'

const filters = ['All', 'Offline-First ERP', 'AI & SaaS']
const visuals = {
  'ai-health-coach': {
    icon: HeartPulse,
    gradient: 'from-emerald-100 via-teal-50 to-cyan-100',
    accent: 'text-emerald-700',
    label: 'AI health coach',
  },
  'ai-prompt-workflow': {
    icon: WandSparkles,
    gradient: 'from-violet-100 via-fuchsia-50 to-amber-100',
    accent: 'text-violet-700',
    label: 'Prompt workflow',
  },
}

function StoneflowPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50 to-sky-100 p-4 sm:h-52 sm:p-5"
    >
      <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/70 bg-white/25" />
      <div className="absolute -bottom-28 -left-12 h-56 w-56 rounded-full border border-white/70 bg-white/30" />
      <div className="relative mx-auto flex h-full max-w-[330px] flex-col overflow-hidden rounded-xl border border-white/90 bg-white/80 shadow-[0_12px_30px_rgba(30,41,59,0.12)] backdrop-blur-sm">
        <div className="flex h-8 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/80 px-2.5">
          <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-tight text-slate-700">
            <StoneflowMark className="h-4 w-4 text-indigo-600" />
            stoneflow
          </span>
          <span aria-hidden="true" className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </span>
        </div>
        <StoneflowImageSlot
          src="/images/stoneflow/weighbridge-hero.png"
          label="Stoneflow weighbridge console"
          className="relative m-2 min-h-0 flex-1 rounded-lg bg-slate-50"
          imageClassName="object-cover"
        />
      </div>
    </div>
  )
}

function Preview({ project }) {
  if (project.slug === 'stoneflow-erp') return <StoneflowPreview />

  const visual = visuals[project.slug] ?? visuals['ai-prompt-workflow']
  const Icon = visual.icon

  return (
    <div
      aria-hidden="true"
      className={`relative h-48 overflow-hidden bg-gradient-to-br ${visual.gradient} p-4 sm:h-52 sm:p-5`}
    >
      <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/70 bg-white/25" />
      <div className="absolute -bottom-28 -left-12 h-56 w-56 rounded-full border border-white/70 bg-white/25" />
      <div className="relative flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-white/75 shadow-sm">
          <Icon size={17} className={visual.accent} />
        </span>
        <span className="rounded-full border border-white/80 bg-white/70 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-wide text-slate-600">
          {visual.label}
        </span>
      </div>

      <div className="absolute inset-x-7 bottom-4 top-[3.65rem] rounded-xl border border-white/80 bg-white/65 p-3 shadow-[0_8px_24px_rgba(30,41,59,0.08)] backdrop-blur-sm transition duration-300 group-hover:-translate-y-1 sm:inset-x-9 sm:bottom-5 sm:top-[4rem] motion-reduce:transition-none">
        <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
          <div className="flex items-center gap-1.5">
            <span className={`flex h-5 w-5 items-center justify-center rounded-md bg-white ${visual.accent}`}>
              <Icon size={11} />
            </span>
            <span className="h-1.5 w-16 rounded-full bg-slate-300/80" />
          </div>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </div>
        </div>

        {project.slug === 'ai-health-coach' && (
          <div className="mt-2.5 flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[5px] border-emerald-100 bg-white text-emerald-600 shadow-inner">
              <HeartPulse size={18} />
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <span className="block h-2 w-3/4 rounded-full bg-slate-300/80" />
              <span className="block h-1.5 w-full rounded-full bg-slate-200" />
              <span className="block h-1.5 w-4/5 rounded-full bg-slate-200" />
            </div>
          </div>
        )}

        {project.slug === 'ai-prompt-workflow' && (
          <div className="mt-2.5 grid grid-cols-[1fr_auto] items-center gap-3">
            <div className="space-y-2">
              <span className="block h-1.5 w-2/5 rounded-full bg-violet-300/80" />
              <span className="block h-1.5 w-full rounded-full bg-slate-200" />
              <span className="block h-1.5 w-4/5 rounded-full bg-slate-200" />
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-100 bg-white/90 text-violet-500">
              <WandSparkles size={16} />
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.045)] transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_18px_42px_rgba(15,23,42,0.11)] motion-reduce:transition-none">
      <Preview project={project} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-wide text-indigo-700">
              {project.category}
            </span>
            {project.status && (
              <span className="inline-flex rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 font-mono text-[9px] font-medium text-emerald-800">
                {project.status}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-slate-500">{project.role}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-xs font-medium leading-5 text-indigo-700">{project.subtitle}</p>
        )}
        <p className="mt-2 min-h-[4.5rem] flex-1 text-sm leading-6 text-slate-600 line-clamp-3">
          {project.shortDescription}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.techStack.slice(0, 3).map(tech => (
            <li
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[9px] text-slate-600"
            >
              {tech}
            </li>
          ))}
          {project.techStack.length > 3 && (
            <li className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[9px] text-slate-500">
              +{project.techStack.length - 3} more
            </li>
          )}
        </ul>

        <Link
          to={`/case-study/${project.slug}`}
          aria-label={`Read case study: ${project.title}`}
          className="mt-5 flex min-h-11 items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 text-sm font-semibold text-slate-700 transition duration-200 hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
        >
          View Case Study
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 transition group-hover:translate-x-0.5 group-hover:bg-indigo-100 motion-reduce:transition-none">
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(project => project.category === active)

  return (
    <section id="projects" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-600">
              Selected work
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Case Studies
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Product thinking and engineering, from a clear problem to a considered solution.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start">
            <div
              className="flex w-fit flex-wrap gap-1 rounded-xl border border-slate-200/80 bg-white p-1 shadow-sm"
              role="group"
              aria-label="Filter case studies"
            >
              {filters.map(filter => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active === filter}
                  onClick={() => setActive(filter)}
                  className={`min-h-10 rounded-lg px-3 text-xs font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none ${
                    active === filter
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-700'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
