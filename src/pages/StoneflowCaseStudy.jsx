import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CircleAlert,
  Code2,
  Database,
  Eye,
  Gauge,
  LockKeyhole,
  MapPin,
  Monitor,
  Network,
  RefreshCw,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  X,
} from 'lucide-react'
import StoneflowImageSlot from '../components/StoneflowImageSlot'
import StoneflowMark from '../components/StoneflowMark'
import { personalInfo, projects } from '../data/portfolio'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'context', label: 'Context & problems' },
  { id: 'scope', label: 'Module scope' },
  { id: 'ownership', label: 'My role' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'offline-sync', label: 'Offline-first sync' },
  { id: 'gallery', label: 'Product gallery' },
  { id: 'hardening', label: 'Hardening & v2.0' },
  { id: 'takeaways', label: 'Takeaways' },
  { id: 'project-navigation', label: 'More work' },
]

const techStack = [
  'React',
  'Laravel Sanctum',
  'MySQL',
  'Windows Edge Agent',
  'SQLite',
  'Offline-First',
]

const observations = [
  {
    icon: Scale,
    title: 'Weighbridge disputes',
    observation:
      'Field observations and product hypotheses include capture errors, duplicate paper slips (kacchi parchi), and tare/gross disputes.',
    responses: [
      'Direct RS-232/IP capture locked to the hardware',
      'Snapshot verification, sequential non-editable IDs, and void alerts',
    ],
    tone: 'indigo',
  },
  {
    icon: Truck,
    title: 'Unlogged trips & credit',
    observation:
      'Cash trips can go unlogged, while customer credit can be difficult to track across disconnected registers.',
    responses: [
      'Hard-gate credit-limit checks',
      'Mandatory CASH / UPI/BANK / CREDIT tagging; automated WhatsApp receipts are a target',
    ],
    tone: 'sky',
  },
  {
    icon: RefreshCw,
    title: 'Shift-close mismatches',
    observation:
      'End-of-day munshi reconciliation can expose stock and royalty mismatches after the work is done.',
    responses: [
      'Single-source shift close with red-flag variance alerts',
      'Offline-first sync for work that cannot stop when the network drops',
    ],
    tone: 'violet',
  },
]

const moduleGroups = [
  {
    status: 'Verified End-to-End',
    note: 'Production-ready core loop',
    tone: 'verified',
    modules: [
      ['Weighbridge', 'Gate · RS-232 · Tickets'],
      ['Sales & Dispatch', 'Orders · Trips'],
      ['Customer', 'Master · Credit limits'],
      ['Accounts & Payments', 'Cash · UPI · Credit ledger'],
    ],
  },
  {
    status: 'Partial / Needs Edge-Case QA',
    note: 'Core workflows still need broader edge-case coverage',
    tone: 'partial',
    modules: [
      ['Transport', 'Vehicle master · Freight'],
      ['Inventory & Production', 'Shift feed · Stockpiles'],
    ],
  },
  {
    status: 'Untested / Read-Only Shell',
    note: 'Not represented as verified functionality',
    tone: 'untested',
    modules: [
      ['Dashboard', 'Live KPIs'],
      ['Financial Summary', 'P&L · Daybook'],
    ],
  },
]

const ownership = [
  {
    title: 'Product discovery & UX',
    detail: 'Operational problem framing and clear workflows for busy weighbridge and dispatch teams.',
    icon: Eye,
  },
  {
    title: 'API contracts',
    detail: 'Laravel Sanctum request and response boundaries across the application.',
    icon: Network,
  },
  {
    title: 'Data model',
    detail: 'MySQL schema design for traceable operational records.',
    icon: Database,
  },
  {
    title: 'Edge execution',
    detail: 'Windows Edge Agent flow and local SQLite queue for offline capture.',
    icon: Monitor,
  },
]

const captureSteps = [
  {
    number: '01',
    title: 'Decoupled capture',
    icon: Gauge,
    description:
      'Continuously read serial/IP frames, apply a sliding stability filter (±0.02 MT over 2s), commit atomically to local SQLite before HTTP, then print the thermal slip without waiting on the network.',
  },
  {
    number: '02',
    title: 'No manual weight overrides',
    icon: LockKeyhole,
    description:
      'The React weight field stays read-only and hardware-locked. The captured value is tied to the agent timestamp and client_tx_id.',
  },
  {
    number: '03',
    title: 'Eventual consistency',
    icon: RefreshCw,
    description:
      'Retry with X-Idempotency-Key and a UNIQUE ticket index. The server assigns canonical sequence numbers while preserving the offline ID (for example, GATE-A-OFF-0042).',
  },
]

const galleryItems = [
  {
    label: 'Weighbridge console',
    description: 'Primary ticket capture and verification view.',
    src: '/images/stoneflow/weighbridge-console.png',
  },
  {
    label: 'Sales & dispatch',
    description: 'Orders and trips workflow.',
    src: '/images/stoneflow/sales-dispatch.png',
  },
  {
    label: 'Customer ledger',
    description: 'Customer master and credit ledger view.',
    src: '/images/stoneflow/customer-ledger.png',
  },
  {
    label: 'Thermal slip · EN/HI',
    description: 'Bilingual thermal slip layout.',
    src: '/images/stoneflow/thermal-slip-en-hi.png',
  },
  {
    label: 'Financial summary',
    description: 'Read-only shell; not part of the verified core loop.',
    src: '/images/stoneflow/financial-summary.png',
  },
]

const hardening = [
  {
    title: 'MSG91 OTP',
    tag: 'Optional · v2.0',
    icon: Smartphone,
    detail:
      'Wrap mobile authentication, credit-override OTP, and slip delivery behind SmsGatewayInterface so the provider stays replaceable.',
  },
  {
    title: 'Cloudflare Turnstile',
    tag: 'Public auth only',
    icon: ShieldCheck,
    detail:
      'Use on public authentication routes only. Keep it off internal Sanctum APIs and offline-sync routes.',
  },
  {
    title: 'EN/HI localization',
    tag: 'Rollout in stages',
    icon: Sparkles,
    detail:
      'Use react-i18next and Laravel Lang keys now, with complete Hindi coverage as a deliberate rollout.',
  },
]

const takeaways = [
  'Design offline behavior around real queues and physical operations, not only network status indicators.',
  'Model eventual consistency so a reconnect can reconcile records without blocking the next truck.',
  'Keep captured hardware values read-only and traceable instead of offering a convenient manual override.',
  'Make partial verification visible; an honest module boundary is more useful than a polished but misleading dashboard.',
]

function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0)
        frame = 0
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-slate-200/80">
      <div
        className="h-full origin-left bg-gradient-to-r from-indigo-600 via-violet-500 to-sky-400"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}

function TableOfContents({ activeSection, mobile = false }) {
  return (
    <nav
      aria-label="Case study contents"
      className={
        mobile
          ? 'sticky top-1 z-30 -mx-5 mb-7 border-y border-slate-200/80 bg-white/95 px-3 py-2 backdrop-blur sm:-mx-8 lg:hidden'
          : 'sticky top-8 hidden rounded-2xl border border-slate-200/80 bg-white/85 p-4 shadow-sm backdrop-blur lg:block'
      }
    >
      {!mobile && (
        <p className="mb-3 px-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          On this page
        </p>
      )}
      <div
        className={
          mobile
            ? 'flex gap-1 overflow-x-auto'
            : 'flex flex-col gap-1'
        }
      >
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={activeSection === section.id ? 'location' : undefined}
            className={`shrink-0 rounded-lg text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none ${
              mobile ? 'px-3 py-2.5' : 'px-2.5 py-2'
            } ${
              activeSection === section.id
                ? 'bg-indigo-50 text-indigo-800'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {!mobile && (
              <span className="mr-2 font-mono text-[9px] text-slate-400">
                {String(index + 1).padStart(2, '0')}
              </span>
            )}
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

function StatusPill({ group }) {
  const tone = {
    verified: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    partial: 'border-amber-200 bg-amber-50 text-amber-800',
    untested: 'border-slate-200 bg-slate-100 text-slate-700',
  }[group.tone]

  return (
    <span className={`inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold ${tone}`}>
      {group.status}
    </span>
  )
}

function ModuleScope() {
  return (
    <section id="scope" className="scroll-mt-24">
      <SectionHeading
        index="03"
        eyebrow="Module scope & verification"
        title="Clear boundaries for what is verified"
        description="A status snapshot of the current scope—distinguishing the production-ready core loop from areas that still need QA or remain shells."
      />

      <div className="mt-5 space-y-3 md:hidden">
        {moduleGroups.map(group => (
          <article key={group.status} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <StatusPill group={group} />
            <p className="mt-2 text-xs leading-5 text-slate-500">{group.note}</p>
            <ul className="mt-4 divide-y divide-slate-100">
              {group.modules.map(([name, detail]) => (
                <li key={name} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-slate-800">{name}</p>
                  <p className="mt-1 text-xs text-slate-500">{detail}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-5 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Stoneflow ERP module verification matrix</caption>
          <thead className="bg-slate-50 text-[10px] font-mono uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="w-64 px-5 py-3 font-medium">Verification status</th>
              <th scope="col" className="px-5 py-3 font-medium">Modules and scope</th>
              <th scope="col" className="w-72 px-5 py-3 font-medium">Boundary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {moduleGroups.map(group => (
              <tr key={group.status} className="align-top">
                <th scope="row" className="px-5 py-5 font-normal">
                  <StatusPill group={group} />
                </th>
                <td className="px-5 py-5">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {group.modules.map(([name, detail]) => (
                      <li key={name}>
                        <p className="text-xs font-semibold text-slate-800">{name}</p>
                        <p className="mt-0.5 text-[11px] leading-5 text-slate-500">{detail}</p>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-5 py-5 text-xs leading-5 text-slate-500">{group.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div>
      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">
        {index} / {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      )}
    </div>
  )
}

function ArchitectureNode({ icon: Icon, title, detail, accent = 'indigo' }) {
  const accentClasses = {
    indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
    sky: 'bg-sky-50 text-sky-700 ring-sky-100',
    violet: 'bg-violet-50 text-violet-700 ring-violet-100',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  }[accent]

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ring-1 ${accentClasses}`}>
        <Icon size={17} aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-xs font-bold leading-5 text-slate-900">{title}</h3>
      <p className="mt-1 text-[10px] leading-4 text-slate-500">{detail}</p>
    </div>
  )
}

function ArchitectureDiagram() {
  return (
    <div className="mt-5 rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-indigo-50/60 p-4 sm:p-6">
      <div className="hidden items-center gap-2 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
        <ArchitectureNode icon={Scale} title="Weighbridge hardware" detail="RS-232 / TCP" accent="sky" />
        <ArrowRight size={17} className="text-indigo-500" aria-hidden="true" />
        <ArchitectureNode icon={Monitor} title="Windows Edge Agent" detail="Local SQLite queue" accent="violet" />
        <ArrowRight size={17} className="text-indigo-500" aria-hidden="true" />
        <ArchitectureNode icon={Database} title="Laravel Sanctum API" detail="MySQL append-only ledger" />
        <ArrowLeft size={17} className="text-indigo-500" aria-hidden="true" />
        <ArchitectureNode icon={Code2} title="React frontend" detail="Operator workflows" accent="slate" />
      </div>

      <div className="grid gap-2 lg:hidden">
        <ArchitectureNode icon={Scale} title="Weighbridge hardware" detail="RS-232 / TCP" accent="sky" />
        <ArrowDown size={16} className="mx-auto text-indigo-500" aria-hidden="true" />
        <ArchitectureNode icon={Monitor} title="Windows Edge Agent" detail="Local SQLite queue" accent="violet" />
        <ArrowDown size={16} className="mx-auto text-indigo-500" aria-hidden="true" />
        <ArchitectureNode icon={Database} title="Laravel Sanctum API" detail="MySQL append-only ledger" />
        <div className="flex items-center justify-center gap-2 py-1 text-[10px] font-medium text-slate-500">
          <ArrowUp size={15} className="text-indigo-500" aria-hidden="true" />
          React requests flow to the API
        </div>
        <ArchitectureNode icon={Code2} title="React frontend" detail="Operator workflows" accent="slate" />
      </div>

      <p className="mt-4 border-t border-slate-200/80 pt-4 text-xs leading-5 text-slate-500">
        Capture commits locally before network delivery. The React application communicates with the API; the edge agent owns the local capture queue.
      </p>
    </div>
  )
}

function SyncSequence() {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3 sm:p-5">
      <svg
        role="img"
        aria-labelledby="sync-sequence-title sync-sequence-desc"
        viewBox="0 0 960 184"
        className="h-auto min-w-[720px] w-full"
      >
        <title id="sync-sequence-title">Offline ticket capture and reconciliation sequence</title>
        <desc id="sync-sequence-desc">
          Gate A captures a ticket offline, commits it to SQLite, retries after reconnect with an idempotency key, then Laravel reconciles it.
        </desc>
        <defs>
          <marker id="stoneflow-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M1 1 7 4 1 7" fill="none" stroke="#6366f1" strokeWidth="1.5" />
          </marker>
        </defs>
        {[220, 460, 700].map(x => (
          <line
            key={x}
            x1={x}
            y1="82"
            x2={x + 25}
            y2="82"
            stroke="#818cf8"
            strokeWidth="2"
            markerEnd="url(#stoneflow-arrow)"
          />
        ))}
        {[
          { x: 16, title: 'Gate A · offline', detail: 'Capture stable frame' },
          { x: 256, title: 'Local SQLite', detail: 'Atomic commit before HTTP' },
          { x: 496, title: 'Reconnect retry', detail: 'X-Idempotency-Key' },
          { x: 736, title: 'Laravel reconcile', detail: 'Canonical sequence + flags' },
        ].map((step, index) => (
          <g key={step.title}>
            <rect
              x={step.x}
              y="34"
              width="204"
              height="96"
              rx="15"
              fill={index === 0 ? '#eef2ff' : '#f8fafc'}
              stroke={index === 0 ? '#c7d2fe' : '#e2e8f0'}
            />
            <circle cx={step.x + 19} cy="57" r="5" fill={index === 0 ? '#4f46e5' : '#818cf8'} />
            <text x={step.x + 33} y="61" fill="#334155" fontSize="13" fontWeight="700">
              {step.title}
            </text>
            <text x={step.x + 18} y="91" fill="#64748b" fontSize="11">
              {step.detail}
            </text>
            <text x={step.x + 18} y="113" fill="#94a3b8" fontSize="10">
              STEP 0{index + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function StoneflowCaseStudy() {
  const [activeSection, setActiveSection] = useState('overview')
  const [lightbox, setLightbox] = useState(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    )

    sections.forEach(section => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!lightbox) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [lightbox])

  const openImage = image => setLightbox(image)
  const previousProject = projects.find(project => project.slug === 'ai-health-coach')
  const nextProject = projects.find(project => project.slug === 'ai-prompt-workflow')

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <ReadingProgress />
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-10">
          <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
            <TableOfContents activeSection={activeSection} />
          </aside>
          <article className="min-w-0 lg:col-start-1 lg:row-start-1">
            <section id="overview" className="scroll-mt-24">
              <Link
                to="/#projects"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-semibold text-slate-600 transition hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 motion-reduce:transition-none"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Back to Portfolio
              </Link>

              <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                      <StoneflowMark className="h-4 w-4 text-indigo-600" />
                      Stoneflow ERP
                    </span>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold text-emerald-800">
                      Launch-Ready — Pre-Launch
                    </span>
                  </div>

                  <h1 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl">
                    Stoneflow ERP
                  </h1>
                  <p className="mt-3 text-base font-semibold leading-6 text-indigo-700 sm:text-lg">
                    Offline-First SaaS ERP for Stone Crushers &amp; Quarries
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                    A multi-tenant operations platform for weighbridge capture, dispatch, credit ledgers, and shift reconciliation—with a Windows Edge Agent designed to keep capture moving offline.
                  </p>

                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                      My role
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900">Frontend Engineer</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      End-to-end Product, UI/UX, Architecture &amp; Full-Stack Execution
                    </p>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stoneflow technology stack">
                    {techStack.map(tech => (
                      <li
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[10px] text-slate-600"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.7rem] border border-slate-200 bg-white p-2.5 shadow-[0_20px_55px_rgba(15,23,42,0.10)] sm:p-3">
                  <div className="flex h-10 items-center justify-between border-b border-slate-100 px-2">
                    <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <StoneflowMark className="h-5 w-5 text-indigo-600" />
                      stoneflow
                    </span>
                    <span className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-wide text-slate-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                      Weighbridge console
                    </span>
                  </div>
                  <StoneflowImageSlot
                    src="/images/stoneflow/weighbridge-hero.png"
                    label="Stoneflow weighbridge console"
                    className="mt-2 aspect-[16/9] rounded-xl bg-slate-50"
                  />
                </div>
              </div>
            </section>

            <TableOfContents activeSection={activeSection} mobile />

            <section id="context" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="02"
                eyebrow="Context & operational problems"
                title="Designed around the work on the ground"
                description="These are field observations and product hypotheses—not a quantified interview study. The product response focuses on making records traceable while keeping day-to-day operations moving."
              />
              <div className="mt-5 grid gap-3 lg:grid-cols-3">
                {observations.map(item => {
                  const Icon = item.icon
                  const iconTone = {
                    indigo: 'bg-indigo-50 text-indigo-700',
                    sky: 'bg-sky-50 text-sky-700',
                    violet: 'bg-violet-50 text-violet-700',
                  }[item.tone]
                  return (
                    <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconTone}`}>
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-xs leading-5 text-slate-600">{item.observation}</p>
                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
                          Product response
                        </p>
                        <ul className="mt-2 space-y-2">
                          {item.responses.map(response => (
                            <li key={response} className="flex gap-2 text-xs leading-5 text-slate-700">
                              <Check size={14} className="mt-0.5 shrink-0 text-indigo-500" aria-hidden="true" />
                              <span>{response}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>

            <div className="mt-12 sm:mt-16">
              <ModuleScope />
            </div>

            <section id="ownership" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="04"
                eyebrow="My role & frontend-first ownership"
                title="Frontend engineering at the center"
                description="Frontend Engineering is my primary ownership area, supported by product, UX, architecture, and full-stack execution across the workflow."
              />
              <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <article className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-5 shadow-sm sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Code2 size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">Frontend engineering</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    React UI architecture for hardware-locked, read-only capture; clear offline and pending-sync states; thermal slip print views; and visible conflict badges.
                  </p>
                </article>
                <div className="grid gap-3 sm:grid-cols-2">
                  {ownership.map(item => {
                    const Icon = item.icon
                    return (
                      <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <Icon size={17} className="text-indigo-600" aria-hidden="true" />
                        <h3 className="mt-3 text-xs font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-1.5 text-xs leading-5 text-slate-500">{item.detail}</p>
                      </article>
                    )
                  })}
                </div>
              </div>
            </section>

            <section id="architecture" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="05"
                eyebrow="System architecture"
                title="Local capture, deliberate sync"
                description="The edge agent bridges weighbridge hardware and the API; the React application sends authenticated requests to the same API."
              />
              <ArchitectureDiagram />
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4">
                <span className="mr-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Optional / v2.0
                </span>
                {['MSG91 OTP · SmsGatewayInterface', 'Turnstile · public auth only', 'EN/HI · react-i18next + Laravel Lang'].map(item => (
                  <span key={item} className="rounded-full bg-slate-100 px-2.5 py-1.5 text-[10px] text-slate-600">
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section id="offline-sync" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="06"
                eyebrow="Deep dive · offline-first sync"
                title="Keep the queue moving without losing the trail"
                description="The hardest design tension: variable Avery / Essae / Rice Lake serial frames, a zero-spinner peak-hour flow, and zero manual weight overrides—even when a truck enters Gate A offline and exits Gate B online."
              />
              <div className="mt-5 grid gap-3 lg:grid-cols-3">
                {captureSteps.map(step => {
                  const Icon = step.icon
                  return (
                    <article key={step.number} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">STEP {step.number}</span>
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-slate-600">{step.description}</p>
                    </article>
                  )
                })}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
                <CircleAlert size={17} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
                <p className="text-xs leading-5 text-amber-900">
                  Non-blocking owner alerts flag <code className="font-mono font-semibold">PENDING_RECONCILIATION</code> and <code className="font-mono font-semibold">CREDIT_OVERRUN_OFFLINE</code> for review.
                </p>
              </div>
              <h3 className="mt-7 text-sm font-bold text-slate-900">Offline ticket → server reconciliation</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                The local commit happens before HTTP; reconnect retries are idempotent.
              </p>
              <SyncSequence />
            </section>

            <section id="gallery" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="07"
                eyebrow="Product gallery"
                title="Product surfaces"
                description="Screenshot slots are ready for exported product captures. Until those files are added, each frame identifies its expected path rather than showing invented UI or data."
              />
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {galleryItems.map(item => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => openImage(item)}
                    aria-label={`Enlarge screenshot: ${item.label}`}
                    aria-haspopup="dialog"
                    className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-2.5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
                  >
                    <StoneflowImageSlot
                      src={item.src}
                      label={item.label}
                      className="aspect-[16/9] rounded-xl bg-slate-50"
                      imageClassName="object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                    <span className="flex items-center justify-between gap-2 px-1 pb-1 pt-3">
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-slate-800">{item.label}</span>
                        <span className="mt-1 block text-[10px] leading-4 text-slate-500">{item.description}</span>
                      </span>
                      <ArrowUpRight size={15} className="shrink-0 text-indigo-600" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section id="hardening" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="08"
                eyebrow="Hardening & v2.0"
                title="Keep integrations replaceable and scoped"
                description="These are explicit hardening decisions and rollout boundaries—not claims that every integration is already live."
              />
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {hardening.map(item => {
                  const Icon = item.icon
                  return (
                    <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[9px] text-slate-500">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-slate-600">{item.detail}</p>
                    </article>
                  )
                })}
              </div>
            </section>

            <section id="takeaways" className="mt-12 scroll-mt-24 sm:mt-16">
              <SectionHeading
                index="09"
                eyebrow="Key engineering takeaways"
                title="Build for the operation, not the happy path"
              />
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {takeaways.map((item, index) => (
                  <li key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 font-mono text-[10px] font-semibold text-indigo-700">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-6 text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="project-navigation" className="mt-12 scroll-mt-24 border-t border-slate-200 pt-7 sm:mt-16">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">
                    Next steps
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    Explore more of my work
                  </h2>
                </div>
                <Link
                  to="/#contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
                >
                  Contact me <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <nav aria-label="Project navigation" className="mt-5 grid gap-3 sm:grid-cols-2">
                {previousProject && (
                  <Link
                    to={`/case-study/${previousProject.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md"
                  >
                    <span className="flex items-center gap-2 text-xs text-slate-500">
                      <ArrowLeft size={13} aria-hidden="true" /> Previous project
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-slate-800 transition group-hover:text-indigo-700">
                      {previousProject.title}
                    </span>
                  </Link>
                )}
                {nextProject && (
                  <Link
                    to={`/case-study/${nextProject.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 text-right transition hover:border-indigo-200 hover:shadow-md"
                  >
                    <span className="flex items-center justify-end gap-2 text-xs text-slate-500">
                      Next project <ArrowRight size={13} aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-slate-800 transition group-hover:text-indigo-700">
                      {nextProject.title}
                    </span>
                  </Link>
                )}
              </nav>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/#projects"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
                >
                  <ArrowLeft size={15} aria-hidden="true" /> Back to Portfolio
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={13} aria-hidden="true" />
                  {personalInfo.location}
                </span>
              </div>
            </section>
          </article>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onMouseDown={event => {
            if (event.target === event.currentTarget) setLightbox(null)
          }}
        >
          <div className="relative w-full max-w-6xl rounded-2xl border border-white/15 bg-slate-900 p-3 shadow-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div>
                <h2 id="lightbox-title" className="text-sm font-semibold text-white">
                  {lightbox.label}
                </h2>
                <p className="mt-1 text-[11px] text-slate-400">{lightbox.description}</p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close screenshot preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <StoneflowImageSlot
              key={lightbox.src}
              src={lightbox.src}
              label={lightbox.label}
              className="h-[72vh] min-h-64 max-h-[780px] rounded-xl bg-slate-800"
              imageClassName="object-contain"
            />
          </div>
        </div>
      )}
    </main>
  )
}

export default StoneflowCaseStudy
