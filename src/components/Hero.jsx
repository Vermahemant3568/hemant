import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Copy, MapPin, Sparkles } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

export default function Hero() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      console.error('Unable to copy email address to clipboard.', error)
    }
  }

  return (
    <section
      id="home"
      className="relative isolate w-full overflow-x-clip pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle,_rgba(148,163,184,0.32)_1px,_transparent_1px)] [background-size:26px_26px]"
        style={{
          maskImage: 'radial-gradient(ellipse 90% 82% at 50% 28%, #000 28%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 82% at 50% 28%, #000 28%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-12 -z-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl sm:top-16 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-64 w-64 rounded-full bg-sky-100/70 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:gap-16">
          <div className="min-w-0 w-full">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-emerald-800 shadow-sm backdrop-blur">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin size={13} aria-hidden="true" />
                Noida, India · Remote-ready
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-[2.65rem] font-bold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:mt-7 sm:text-5xl lg:text-[3.55rem]">
              I engineer modern web experiences with a{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent">
                designer’s eye.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              I’m Hemant Kumar, a Frontend Engineer with 4+ years of product delivery experience.
              I work with React, Next.js, and TypeScript, bringing a UI/UX background to responsive,
              user-friendly web applications.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.14)] transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
              >
                View My Projects <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
              >
                Contact Me <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-white/70 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>

            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-x-5 gap-y-4 border-t border-slate-200/80 pt-5 sm:mt-10 sm:grid-cols-4 sm:gap-5 sm:pt-6">
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">4+ years</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Experience</p>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">React + Next.js</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Frontend</p>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">TypeScript</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Typed JavaScript</p>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">UI/UX</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Design background</p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[390px] lg:mx-0 lg:justify-self-end">
            <div className="group/card relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 -rotate-3 rounded-[2rem] bg-gradient-to-br from-indigo-200/70 via-sky-100/60 to-violet-200/70"
              />
              <article className="relative overflow-hidden rounded-[1.65rem] border border-white/80 bg-white p-2.5 shadow-[0_24px_70px_rgba(30,41,59,0.16)] transition duration-300 group-hover/card:-translate-y-1 group-hover/card:shadow-[0_28px_76px_rgba(30,41,59,0.19)] motion-reduce:transition-none">
                <div className="relative flex aspect-[4/4.15] items-center justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-indigo-100 via-violet-50 to-sky-100">
                  <div
                    aria-hidden="true"
                    className="absolute -right-14 -top-20 h-60 w-60 rounded-full border border-white/70 bg-white/20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/70 bg-sky-200/20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute h-52 w-52 rounded-full border border-white/70 sm:h-60 sm:w-60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400 opacity-90 shadow-[0_20px_50px_rgba(79,70,229,0.28)] transition duration-500 group-hover/card:scale-105 motion-reduce:transition-none sm:h-48 sm:w-48"
                  />
                  <span className="relative -translate-x-1.5 -translate-y-1 font-mono text-7xl font-semibold tracking-[-0.11em] text-white drop-shadow-sm sm:text-8xl">
                    HK
                  </span>
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 shadow-sm backdrop-blur sm:left-5 sm:top-5">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                    Available
                  </span>
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/70 text-indigo-700 shadow-sm backdrop-blur">
                    <Sparkles size={18} aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/55 to-transparent px-5 pb-5 pt-14 text-white sm:px-6 sm:pb-6">
                    <p className="text-xl font-semibold tracking-tight sm:text-2xl">{personalInfo.name}</p>
                    <p className="mt-1 text-sm text-white/80">Frontend Engineer</p>
                    <div className="mt-3 flex flex-wrap gap-2" aria-label="Primary technologies">
                      {['React', 'Next.js', 'TypeScript'].map(area => (
                        <span
                          key={area}
                          className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-2.5 py-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <MapPin size={14} className="shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate text-xs font-medium text-slate-600">Noida, India</span>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">Developer · HK</span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
