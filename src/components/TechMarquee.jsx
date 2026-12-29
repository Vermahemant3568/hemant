import { Code2, Database, Layers3, Monitor } from 'lucide-react'

const primaryTechnologies = ['React', 'Next.js', 'TypeScript', 'JavaScript']

const supportingGroups = [
  {
    name: 'Styling & frontend',
    detail: 'Responsive interfaces',
    icon: Monitor,
    technologies: ['Tailwind CSS', 'HTML', 'CSS', 'Responsive Design'],
  },
  {
    name: 'Backend knowledge',
    detail: 'Supporting skills',
    icon: Database,
    technologies: ['Node.js', 'PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'REST APIs'],
  },
  {
    name: 'Design & dev tools',
    detail: 'Product workflow',
    icon: Layers3,
    technologies: ['Figma', 'Git', 'Vite', 'Chrome DevTools'],
  },
]

export default function TechMarquee() {
  return (
    <section
      aria-labelledby="toolkit-heading"
      className="relative isolate overflow-hidden border-y border-slate-200/70 bg-gradient-to-b from-slate-50/90 to-white py-12 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-7 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-600">
              The tools behind the work
            </p>
            <h2
              id="toolkit-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              My Engineering Toolkit
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-500">
            Frontend first, with the tools to support thoughtful product work.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <article className="group relative isolate overflow-hidden rounded-[1.65rem] bg-gradient-to-br from-indigo-700 via-violet-700 to-indigo-950 p-5 text-white shadow-[0_18px_46px_rgba(79,70,229,0.18)] sm:p-6">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full border border-white/10 bg-white/5 transition duration-500 group-hover:scale-110 motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -left-20 -z-10 h-64 w-64 rounded-full border border-white/10"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white shadow-inner">
                <Code2 size={19} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-indigo-50">
                Primary stack
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">Frontend core</h3>
            <p className="mt-1 text-sm leading-5 text-indigo-100/80">
              The technologies at the center of my work.
            </p>
            <ul
              className="mt-5 grid grid-cols-2 gap-2"
              aria-label="Primary frontend technologies"
            >
              {primaryTechnologies.map(technology => (
                <li
                  key={technology}
                  className="flex min-h-11 items-center rounded-xl border border-white/15 bg-white/10 px-3 text-sm font-medium text-white shadow-sm backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 motion-reduce:transition-none"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </article>

          <div className="divide-y divide-slate-200/80 rounded-[1.65rem] border border-slate-200/80 bg-white/75 px-4 shadow-[0_8px_28px_rgba(15,23,42,0.035)] sm:px-5">
            {supportingGroups.map(group => {
              const Icon = group.icon
              return (
                <section
                  key={group.name}
                  aria-label={group.name}
                  className="flex flex-col gap-3 py-4 first:pt-4 last:pb-4 sm:flex-row sm:items-start sm:gap-4"
                >
                  <div className="flex shrink-0 items-center gap-2.5 sm:w-40">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-800">{group.name}</h3>
                      <p className="mt-0.5 text-[10px] text-slate-500">{group.detail}</p>
                    </div>
                  </div>
                  <ul
                    className="flex min-w-0 flex-wrap gap-1.5 sm:pt-0.5"
                    aria-label={`${group.name} technologies`}
                  >
                    {group.technologies.map(technology => (
                      <li
                        key={technology}
                        className="inline-flex min-h-8 items-center rounded-lg bg-slate-100/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 hover:text-indigo-700 motion-reduce:transition-none"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
