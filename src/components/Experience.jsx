import { Building2, CalendarDays } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-50/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-600">
            Career timeline
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Experience
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            A blend of product design, frontend work, and delivery leadership.
          </p>
        </div>

        <ol className="relative space-y-4 before:absolute before:bottom-7 before:left-[13px] before:top-7 before:w-px before:bg-gradient-to-b before:from-indigo-200 before:via-slate-200 before:to-transparent sm:space-y-5 sm:before:left-[17px]">
          {experience.map(job => (
            <li
              key={`${job.company}-${job.period}`}
              className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-3 sm:grid-cols-[36px_minmax(0,1fr)] sm:gap-5"
            >
              <div className="relative z-10 flex justify-center pt-6">
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 rounded-full ring-4 ring-slate-50 ${
                    job.current
                      ? 'bg-gradient-to-br from-indigo-500 to-violet-500'
                      : 'bg-slate-300'
                  }`}
                />
              </div>

              <article
                className={`min-w-0 rounded-2xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] motion-reduce:transition-none sm:rounded-3xl sm:p-6 ${
                  job.current
                    ? 'border border-indigo-100/90 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/60'
                    : 'border border-slate-200/80 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600">
                    <Building2 size={15} className="shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate">{job.company}</span>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {job.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200/80">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Current
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[10px] text-slate-500 ring-1 ring-inset ring-slate-200/80">
                      <CalendarDays size={12} aria-hidden="true" />
                      {job.period}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900 sm:text-xl">
                  {job.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{job.type}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{job.summary}</p>

                <ul className="mt-4 grid gap-2 sm:gap-2.5">
                  {job.highlights.map(point => (
                    <li key={point} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                      <span
                        aria-hidden="true"
                        className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${
                          job.current ? 'bg-indigo-500' : 'bg-slate-400'
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
