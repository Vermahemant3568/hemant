export const personalInfo = {
  name: 'Hemant Kumar',
  role: 'Frontend Engineer',
  headline: 'Frontend Engineer building fast, scalable React, Next.js & AI-powered web apps.',
  location: 'Noida, India · Remote-Ready',
  email: 'vermahemant3568@gmail.com',
  bio: 'Frontend Engineer with 4+ years of product delivery experience (including leading a small team for BFSI enterprise clients at Devnagri AI) and a strong UI/UX background. I build end-to-end web applications using React, TypeScript, Next.js, Node.js, and Laravel—turning complex requirements and Figma designs into fast, production-ready interfaces.',
  socials: {
    // TODO: Replace with Hemant's GitHub profile URL.
    github: '',
    // TODO: Replace with Hemant's LinkedIn profile URL.
    linkedin: '',
  },
}

export const skills = [
  { group: 'Frontend', icon: 'monitor', level: 'Core', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive Design'] },
  { group: 'Backend & Databases', icon: 'server', level: 'Working Knowledge', items: ['Node.js', 'PHP', 'Laravel', 'REST APIs', 'MySQL', 'PostgreSQL'] },
  { group: 'AI & Workflow', icon: 'sparkles', level: 'Building', items: ['LLM / ChatGPT API Integration', 'AI Workflow Automation', 'Cursor / Claude Code', 'Prompt Engineering'] },
  { group: 'Design & Tools', icon: 'layers', level: 'Product Delivery', items: ['Figma', 'UI/UX Systems', 'Git & GitHub', 'Chrome DevTools', 'Performance Optimization', 'Vite'] },
]

export const experience = [
  {
    title: 'Senior Designer & Project Lead (BFSI Operations)', company: 'Devnagri AI Pvt Ltd', period: '2023–Present', duration: '2023–Present', type: 'Full-time', current: true,
    summary: 'Managed end-to-end project delivery for enterprise BFSI clients, combining delivery leadership with UI/UX quality oversight.',
    highlights: ['Led a 2-person team through delivery milestones and reviews', 'Coordinated vendors and freelancers across project workstreams', 'Oversaw UI/UX quality and delivery against strict enterprise deadlines'],
    tags: ['Project Delivery', 'BFSI', 'UI/UX', 'Team Leadership', 'Vendor Coordination'],
  },
  {
    title: 'UI/UX Designer & Frontend Developer', company: 'Fourtek IT Solutions', period: '2021–2023', duration: '2021–2023', type: 'Full-time', current: false,
    summary: 'Designed and built production web experiences, connecting interface design with frontend and backend implementation.',
    highlights: ['Built responsive interfaces and reusable React components', 'Integrated REST APIs and implemented PHP/Laravel and MySQL features', 'Translated Figma designs into responsive, production-ready interfaces'],
    tags: ['React', 'JavaScript', 'HTML/CSS', 'PHP', 'Laravel', 'MySQL', 'Figma'],
  },
  {
    title: 'UI/UX Design Intern', company: 'Fourtek IT Solutions', period: '2020–2021', duration: '2020–2021', type: 'Internship', current: false,
    summary: 'Contributed to product design foundations for web and mobile client projects.',
    highlights: ['Created wireframes and interactive prototypes', 'Helped establish reusable design systems and components'],
    tags: ['Figma', 'Wireframes', 'Prototyping', 'Design Systems'],
  },
]

export const education = [
  { degree: 'BCA (Bachelor of Computer Applications)', institution: 'IGNOU', year: '2021–2023', grade: 'First Class', percentage: '72%', highlights: ['Specialisation in Software Development & Web Technologies'] },
]

export const certifications = [
  { type: 'diploma', title: 'Diploma in Web Designing (DWD)', issuer: 'Aptech Learning, Noida', year: '2020', desc: 'Web design fundamentals, HTML, CSS, JavaScript, and visual design tools.' },
  { type: 'diploma', title: 'ADCA — Advanced Diploma in Computer Applications', issuer: 'Lal Bahadur Shastri Institute, Noida', year: '2019', desc: 'Computer applications and productivity software foundations.' },
]

export const awards = []

export const projects = [
  {
    slug: 'school-erp-system', title: 'Full-Stack School ERP System', category: 'Full-Stack',
    shortDescription: 'A full-stack school management platform concept bringing core academic and administrative workflows into one responsive application.',
    role: 'Full-Stack Developer', duration: 'Product case study', year: 'TBD',
    techStack: ['React', 'TypeScript', 'Node.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
    problem: 'School teams often rely on disconnected tools and manual records for student, class, and administrative workflows, making routine tasks harder to track.',
    goal: 'Design a clear, responsive ERP experience and full-stack foundation that brings essential school operations into a single role-aware product.',
    process: [
      { step: 'Map core workflows', detail: 'Identify the key school roles and organize student, class, and administration tasks into understandable workflows.' },
      { step: 'Build the interface system', detail: 'Create reusable React and TypeScript UI patterns with responsive layouts and consistent Tailwind styling.' },
      { step: 'Connect application services', detail: 'Shape REST API boundaries and data flows across the Node.js/Laravel service layer and MySQL storage.' },
      { step: 'Refine and validate', detail: 'Review forms, navigation, and key states for clarity, consistency, and practical day-to-day use.' },
    ],
    architecture: 'Responsive React + TypeScript client with reusable UI components, REST API integration, and a service/data layer using Node.js, Laravel, and MySQL.',
    outcomes: ['Defined a unified product direction for school operations', 'Established reusable frontend patterns for responsive screens', 'Outlined a full-stack architecture spanning APIs and relational data'],
    learnings: 'A useful ERP depends on clear role-based workflows as much as its technical foundation. Consistent interaction patterns and well-defined API boundaries make complex administrative tools easier to use and extend.',
  },
  {
    slug: 'ai-health-coach', title: 'AI Health Coach Web Application', category: 'AI & SaaS',
    shortDescription: 'A responsive AI coaching product concept for turning user goals and check-ins into approachable, personalized guidance.',
    role: 'Frontend & Product Design', duration: 'Product case study', year: 'TBD',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API', 'AI Integration'],
    problem: 'People can find it difficult to turn general wellness intentions into consistent, manageable daily actions and track their progress.',
    goal: 'Create a calm, accessible web experience that helps users share goals, review progress, and receive AI-assisted guidance through clear product flows.',
    process: [
      { step: 'Shape the coaching journey', detail: 'Organize onboarding, goal setting, check-ins, and progress review into a focused user journey.' },
      { step: 'Design the frontend experience', detail: 'Use React, TypeScript, and Tailwind CSS to build a responsive interface with clear hierarchy and useful states.' },
      { step: 'Plan AI interactions', detail: 'Define REST API integration points for sending user context and presenting generated coaching responses.' },
      { step: 'Review usability and trust', detail: 'Keep guidance understandable and make the product experience supportive, transparent, and easy to navigate.' },
    ],
    architecture: 'React and TypeScript frontend with reusable coaching UI, REST API integration, and an AI service boundary for personalized responses.',
    outcomes: ['Mapped onboarding through recurring check-ins', 'Defined clear UI patterns for AI responses and progress feedback', 'Created an integration approach that separates interface and AI service concerns'],
    learnings: 'AI product quality depends on the experience around the model. Clear context, predictable loading and error states, and readable responses help make an AI feature feel useful within a real product.',
  },
  {
    slug: 'ai-prompt-workflow', title: 'AI-Powered Prompt Workflow Tool', category: 'AI & SaaS',
    shortDescription: 'A Python workflow tool that uses structured prompts and the ChatGPT API to generate consistent content in reusable formats.',
    role: 'GenAI Developer', duration: '4 weeks', year: '2024',
    techStack: ['Python', 'ChatGPT API', 'Prompt Engineering', 'JSON/TXT Export'],
    problem: 'Repeated content drafting required similar instructions each time and produced inconsistent formatting, making the work slower to reuse.',
    goal: 'Build a reusable workflow that accepts structured inputs, applies prompt templates, and returns consistent outputs ready for downstream use.',
    process: [
      { step: 'Design prompt templates', detail: 'Separate reusable instructions from variable content and define expected output structures.' },
      { step: 'Implement API workflow', detail: 'Use Python to parse inputs, assemble prompts, call the ChatGPT API, and handle responses.' },
      { step: 'Iterate on output quality', detail: 'Refine prompt patterns and check that generated content follows the requested structure.' },
      { step: 'Export results', detail: 'Format generated content as JSON or plain text for easy review and reuse.' },
    ],
    architecture: 'Python workflow layer for input parsing and prompt assembly, ChatGPT API integration for generation, and JSON/TXT output formatting.',
    outcomes: ['Made prompt instructions reusable across repeated tasks', 'Added structured JSON and plain-text output options', 'Established an extensible foundation for batch workflow automation'],
    learnings: 'Reliable AI workflows need explicit input and output contracts. Iterating on prompts and validating the resulting structure are central parts of building useful model-powered tools.',
  },
].map(project => ({
  ...project,
  description: project.shortDescription,
  tools: project.techStack,
  achievements: project.outcomes,
  caseStudy: {
    duration: project.duration,
    role: project.role,
    year: project.year,
    problem: project.problem,
    goal: project.goal,
    process: project.process,
    results: project.outcomes.map((desc, i) => ({ metric: `Outcome ${i + 1}`, value: 'Delivered', desc })),
    learnings: project.learnings,
    architecture: project.architecture,
  },
}))
