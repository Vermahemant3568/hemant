import { Code2, Database, PenTool, Sparkles } from 'lucide-react'
import { skills } from '../data/portfolio'

const icons = {
  Frontend: Code2,
  'Backend & Databases': Database,
  'AI & Workflow': Sparkles,
  'Design & Tools': PenTool,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 -z-10 h-80 w-80 rounded-full bg-sky-100/45 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-600">
            Skills, strengths &amp; tools
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Skills &amp; Tools
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            A closer look at my frontend foundation and the skills I use across product work.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ group, level, items }, index) => {
            const Icon = icons[group] ?? Code2
            const isCore = group === 'Frontend'

            return (
              <article
                key={group}
                className={`group min-w-0 rounded-[1.6rem] p-5 transition duration-300 hover:-translate-y-0.5 motion-reduce:transition-none sm:p-6 ${
                  isCore
                    ? 'border border-indigo-100 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/70 shadow-[0_12px_34px_rgba(79,70,229,0.07)] sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[minmax(190px,0.65fr)_minmax(0,1.35fr)] lg:items-center lg:gap-8'
                    : 'border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.045)] hover:border-indigo-100 hover:shadow-[0_14px_34px_rgba(15,23,42,0.075)]'
                }`}
              >
                <div className="mb-5 flex items-center justify-between gap-3 lg:mb-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isCore
                          ? 'bg-indigo-100 text-indigo-700 group-hover:bg-indigo-200/80'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-700'
                      }`}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                        {group}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                      isCore
                        ? 'bg-indigo-100/80 text-indigo-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {level}
                  </span>
                </div>

                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={`${group} skills and tools`}
                >
                  {items.map(item => (
                    <li
                      key={item}
                      className={`inline-flex min-h-9 items-center rounded-lg px-3 py-2 text-xs font-medium transition duration-200 hover:-translate-y-0.5 motion-reduce:transition-none ${
                        isCore
                          ? 'border border-indigo-100/80 bg-white/85 text-indigo-800 shadow-[0_1px_2px_rgba(79,70,229,0.04)] hover:border-indigo-200 hover:bg-white'
                          : 'bg-slate-100/80 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
