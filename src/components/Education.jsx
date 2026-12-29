import { Award, GraduationCap } from 'lucide-react'
import { education, certifications } from '../data/portfolio'

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/70 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-600">
            Education &amp; credentials
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Academic &amp; Professional Training
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Formal study and practical training that shaped my foundation in software and web design.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {education.map(item => (
            <article
              key={item.degree}
              className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[1.7rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50/80 p-5 shadow-[0_12px_34px_rgba(79,70,229,0.065)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(79,70,229,0.11)] motion-reduce:transition-none sm:p-7"
            >
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full border border-white/80 bg-white/30 transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/80 text-indigo-700 shadow-sm">
                  <GraduationCap size={22} aria-hidden="true" />
                </span>
                <span className="rounded-full border border-indigo-100 bg-white/75 px-3 py-1.5 font-mono text-[10px] font-medium text-slate-600">
                  {item.year}
                </span>
              </div>

              <div className="mt-7">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                  Degree
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-600">{item.institution}</p>
              </div>

              {item.highlights?.length > 0 && (
                <p className="mt-5 max-w-md text-sm leading-6 text-slate-600">
                  {item.highlights[0]}
                </p>
              )}

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {[item.grade, item.percentage].filter(Boolean).map(detail => (
                  <span
                    key={detail}
                    className="inline-flex min-h-9 items-center rounded-xl border border-white/90 bg-white/85 px-3 text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <div className="min-w-0">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  Professional training
                </h3>
                <p className="mt-1 text-xs text-slate-500">Diplomas &amp; certificates</p>
              </div>
              <span className="font-mono text-[10px] text-slate-400">
                {certifications.length} credentials
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {certifications.map(item => (
                <article
                  key={item.title}
                  className="group min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-indigo-100 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] motion-reduce:transition-none sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-700">
                      <Award size={17} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-indigo-600">
                          {item.type}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-500">
                          {item.year}
                        </span>
                      </div>
                      <h4 className="mt-2 text-sm font-bold leading-snug text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-slate-600">{item.issuer}</p>
                      <p className="mt-2 text-xs leading-5 text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
