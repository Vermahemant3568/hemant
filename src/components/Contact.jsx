import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  const copyEmail = async () => {
    setCopyError(false)
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      console.error('Unable to copy email address to clipboard.', error)
      setCopied(false)
      setCopyError(true)
    }
  }

  const submit = event => {
    event.preventDefault()
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`,
    )
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 motion-reduce:transition-none'

  return (
    <section id="contact" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-indigo-950 p-6 text-white sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10 bg-white/5"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-36 -left-28 -z-10 h-80 w-80 rounded-full border border-white/10"
            />

            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-100">
              Contact
            </p>
            <h2 className="mt-3 max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Have a role or product in mind?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-indigo-100/85">
              I’m open to Frontend Engineer opportunities and thoughtful product collaborations.
              Tell me a little about what you’re looking for.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-emerald-300/10 px-3 py-2 text-xs font-medium text-emerald-50">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-300" />
              Available for opportunities
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-indigo-100/70">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1 inline-block break-all text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-indigo-100/70">Location</p>
                  <p className="mt-1 text-sm font-semibold text-white">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs font-semibold text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <p className="mt-2 min-h-4 text-xs text-indigo-100/80" aria-live="polite">
                {copyError ? 'Copy wasn’t available. Select the email above to copy it.' : ''}
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="mb-6">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Your email app will open with the message ready to send. Nothing is submitted on this site.
              </p>
            </div>

            <form onSubmit={submit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-semibold text-slate-600">
                  Your name
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={event => setForm({ ...form, name: event.target.value })}
                    className={inputClass}
                    placeholder="Name"
                  />
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-slate-600">
                  Your email
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={event => setForm({ ...form, email: event.target.value })}
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label className="mt-4 block space-y-1.5 text-xs font-semibold text-slate-600">
                Subject <span className="font-normal text-slate-400">(optional)</span>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={event => setForm({ ...form, subject: event.target.value })}
                  className={inputClass}
                  placeholder="Role or project"
                />
              </label>

              <label className="mt-4 block space-y-1.5 text-xs font-semibold text-slate-600">
                Message
                <textarea
                  required
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={event => setForm({ ...form, message: event.target.value })}
                  className={`${inputClass} min-h-28 resize-y`}
                  placeholder="A little context about what you have in mind…"
                />
              </label>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none sm:w-auto"
              >
                Open in Email App <Send size={15} aria-hidden="true" />
                <ArrowUpRight size={14} aria-hidden="true" className="opacity-70" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
