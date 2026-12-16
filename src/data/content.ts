/**
 * ════════════════════════════════════════════════════════════════════
 *  ALL SITE COPY LIVES HERE. Edit text, links and numbers in this file
 *  only; you never need to touch a component.
 *
 *  Lines marked  // TODO: verify  are drafted/inferred and are NOT in
 *  Sejal's résumé. Check them, edit them, then delete the comment.
 * ════════════════════════════════════════════════════════════════════
 */

export type Backdrop = 'butter' | 'sky' | 'coral' | 'sage'

export interface CaseStudy {
  overview: { role: string; team: string; timeline: string; platforms: string; tools: string }
  problem: string
  goals: string[]
  metrics: string[]
  research: { methods: string[]; insights: string[] }
  process: { title: string; body: string }[]
  decisions: { title: string; body: string }[]
  gallery: { src: string; alt: string; caption: string }[]
  impact: { value: string; label: string }[]
  learnings: string[]
  next: string[]
}

export interface Project {
  slug: string
  name: string
  client: string
  mark: string // 1-2 letters shown in the logo chip
  tags: string[]
  year: string
  role: string
  headline: string
  backdrop: Backdrop
  cover: string // file in /public/images
  caseStudy: CaseStudy
}

export const profile = {
  name: 'Sejal Naik',
  monogram: 'SN',
  greeting: "Hi! I'm Sejal,",
  // Words wrapped in *asterisks* are rendered in the italic accent font
  headline:
    'I design research-led experiences that turn *complex commerce and AI products* into *simple, measurable growth*.',
  subline: 'Senior UX Designer · HFI-CUA™ · Design Mentor at ADPList',
  pills: ['E-commerce', 'AI products', '0→1', 'Design systems', 'Cross-platform', 'Research-driven'],
  email: 'sejalnaik.designer@gmail.com',
  phone: '+91 9004025103',
  location: 'Bengaluru, India',
  resumeFile: 'resume.pdf', // put resume.pdf in /public
  links: {
    linkedin: 'https://www.linkedin.com/in/sejaln/',
    adplist: 'https://adplist.org/mentors/sejal-naik', // TODO: verify ADPList profile URL
    portfolio: 'https://sejalnaik.in/',
  },
  // Optional: paste a Formspree endpoint, or set VITE_FORMSPREE_URL. Empty = mailto only.
  formspreeUrl: '',
}

export const about = {
  title: 'A little about *me*',
  portrait: 'portrait.svg', // replace with your photo (portrait.webp / .jpg) and update this name
  portraitAlt: 'Portrait of Sejal Naik',
  story: [
    'I started out as an engineer. For six years at Tata Consultancy Services I built HRM systems for a US bank, which taught me how software really gets made and why good intentions fall apart at handover.',
    'In 2020 I pivoted into UX, and I haven’t looked back. Today I lead UX strategy for CeX’s global e-commerce platforms from Bengaluru, working with product, engineering and business teams across 13 markets.',
    'I’m HFI-certified, I care about evidence over opinion, and on weekends I mentor designers on ADPList.',
  ],
  believe: [
    { title: 'Research before pixels', body: 'Ten minutes with real users beats an hour of debating in a meeting room.' },
    { title: 'Design systems are products', body: 'They need owners, roadmaps and care, so I maintain ours the same way.' },
    { title: 'Measure what matters', body: 'A good design shows up in the numbers: session time, bounce, conversion.' },
  ],
  how: [
    { step: 'Understand', body: 'Users, data, constraints and the business goal.' },
    { step: 'Define', body: 'The real problem, and how we will know it is solved.' },
    { step: 'Design', body: 'Flows, wireframes and prototypes, tested early.' },
    { step: 'Measure', body: 'Ship, watch the metrics, iterate.' },
  ],
  currently: [
    'Designing global e-commerce experiences at CeX',
    'Mentoring designers on ADPList',
    'Learning AI-native design workflows', // TODO: verify
  ],
  mentorship: {
    title: 'Design mentor on *ADPList*',
    body: 'Recognised as a Top 1% Mentor in Design (April 2023), with 50+ sessions delivered to designers worldwide.',
    stats: [
      { value: 'Top 1%', label: 'Design mentor, Apr 2023' },
      { value: '50+', label: 'Sessions worldwide' },
    ],
    cta: 'Book a session on ADPList',
  },
}

export const projects: Project[] = [
  {
    slug: 'cex-webuy',
    name: 'CeX webuy',
    client: 'CeX',
    mark: 'CeX',
    tags: ['E-commerce', 'Web + iOS + Android', 'Design system'],
    year: '2021–Present',
    role: 'Senior Product Designer',
    headline:
      'Redesigning a global marketplace across 13 markets, lifting session duration 17% and cutting bounce rate 23%.',
    backdrop: 'butter',
    cover: 'cover-cex.svg',
    caseStudy: {
      overview: {
        role: 'Senior Product Designer, UX lead',
        team: 'Product Managers, Business Analysts, Developers, stakeholders', // from résumé
        timeline: '6-month redesign, including a month on-site at London HQ',
        platforms: 'Website (desktop + mobile web), iOS, Android',
        tools: 'Figma, Sketch, Jira', // TODO: verify which tools were used on this project
      },
      problem:
        'CeX runs global e-commerce platforms serving the UK, India and 11 other territories. The experience had to feel consistent and trustworthy across every market, device and app, while supporting the business goals of the product and engineering teams.',
      goals: [
        'Redesign the website and mobile apps within six months.',
        'Create one consistent experience across platforms and markets.',
        'Improve engagement, measured through session duration and bounce rate.',
      ],
      metrics: ['Average session duration', 'Bounce rate'],
      research: {
        methods: ['Continuous usability testing', 'Analytics review', 'Stakeholder workshops'], // TODO: verify exact methods
        insights: [
          'Shoppers needed a clearer path from browsing to buying across devices.', // TODO: verify
          'Inconsistent patterns between platforms created friction and extra support effort.', // TODO: verify
        ],
      },
      process: [
        { title: 'Information architecture', body: 'Reorganised navigation and content so key journeys were shorter and easier to scan.' }, // TODO: verify
        { title: 'Task flows', body: 'Mapped the end-to-end flows for browsing, product detail and checkout across web and apps.' }, // TODO: verify
        { title: 'Wireframes & prototypes', body: 'Iterated quickly in Figma with data-informed UX iterations and usability testing.' },
        { title: 'Build with engineering', body: 'Worked alongside developers and product managers so design intent survived to release.' },
      ],
      decisions: [
        { title: 'An atomic design system', body: 'I maintain a comprehensive atomic design system so components behave the same on every platform and in every market.' },
        { title: 'Data-informed iteration', body: 'Every release was followed by testing and analytics, so decisions were based on evidence.' },
      ],
      gallery: [
        { src: 'gallery-1.svg', alt: 'CeX homepage on desktop (placeholder)', caption: 'Homepage, desktop. Replace with your screen.' },
        { src: 'gallery-2.svg', alt: 'CeX product page on mobile (placeholder)', caption: 'Product detail, mobile. Replace with your screen.' },
        { src: 'gallery-3.svg', alt: 'CeX design system components (placeholder)', caption: 'Design system components. Replace with your screen.' },
      ],
      impact: [
        { value: '+17%', label: 'Average session duration' },
        { value: '−23%', label: 'Bounce rate' },
        { value: '13', label: 'Markets served' },
        { value: '6 mo', label: 'Redesign timeline' },
      ],
      learnings: [
        'Spending time with the team in London made alignment dramatically faster.',
        'A well-run design system is the quiet engine behind consistency at scale.',
      ],
      next: ['Keep iterating with usability testing and analytics.', 'Continue growing the design system across markets.'],
    },
  },
  {
    slug: 'meetminutes',
    name: 'MeetMinutes',
    client: 'Insights Machine',
    mark: 'MM',
    tags: ['AI product', '0→1', 'SaaS'],
    year: '2021',
    role: 'Product Designer',
    headline:
      'Designing an AI meeting-summary web app from zero, from research to usability-tested prototype.',
    backdrop: 'sky',
    cover: 'cover-meetminutes.svg',
    caseStudy: {
      overview: {
        role: 'Product Designer (end-to-end design lifecycle)',
        team: 'Cross-functional team at Insights Machine',
        timeline: 'Jun–Nov 2021',
        platforms: 'Web app (Meetminutes.in)',
        tools: 'Figma', // TODO: verify
      },
      problem:
        'Meetings generate decisions and action items that are easily lost. Insights Machine wanted an AI-based meeting summariser, built from scratch, that people would trust and actually use.',
      goals: [
        'Design Meetminutes.in from zero as a web app.',
        'Make summaries quick to scan and easy to act on.', // TODO: verify
        'Validate the design with real users before build.',
      ],
      metrics: ['Task completion in usability tests', 'Time to find an action item'], // TODO: verify, no launch metrics in résumé
      research: {
        methods: ['User research', 'Empathy mapping', 'Usability testing'],
        insights: [
          'People want the decisions and next steps, not a full transcript.', // TODO: verify
          'Trust in AI output depends on being able to check it against the source.', // TODO: verify
        ],
      },
      process: [
        { title: 'User research', body: 'Spoke with people who attend and run meetings to understand what they do with notes afterwards.' },
        { title: 'Wireframing', body: 'Explored structures for summaries, action items and the meeting library.' },
        { title: 'Prototyping', body: 'Built a clickable prototype to test the core flow.' },
        { title: 'Usability testing', body: 'Tested with users and refined the design before handoff.' },
      ],
      decisions: [
        { title: 'Summary first, transcript second', body: 'The most useful content sits at the top; detail is one click away.' }, // TODO: verify
        { title: 'Make AI output checkable', body: 'Summaries link back to the moment in the meeting they came from.' }, // TODO: verify
      ],
      gallery: [
        { src: 'gallery-1.svg', alt: 'MeetMinutes dashboard (placeholder)', caption: 'Meeting library. Replace with your screen.' },
        { src: 'gallery-2.svg', alt: 'MeetMinutes summary view (placeholder)', caption: 'Summary view. Replace with your screen.' },
        { src: 'gallery-3.svg', alt: 'MeetMinutes prototype flow (placeholder)', caption: 'Prototype flow. Replace with your screen.' },
      ],
      impact: [
        { value: '0→1', label: 'Designed from scratch' },
        { value: '5 mo', label: 'Jun–Nov 2021' },
        { value: '100%', label: 'Research to tested prototype' },
      ],
      learnings: ['Designing AI products is mostly designing trust.', 'Early usability tests saved weeks of rework.'], // TODO: verify
      next: ['Explore integrations with calendar and video tools.'], // TODO: verify
    },
  },
  {
    slug: 'dex-metaverse-store',
    name: 'CeX Designer Exchange',
    client: 'CeX',
    mark: 'DeX',
    tags: ['Immersive', 'Retail', 'Concept'],
    year: '2022', // TODO: verify year
    role: 'Senior Product Designer',
    headline: 'An interactive metaverse store that won the Popular Choice Award.',
    backdrop: 'coral',
    cover: 'cover-dex.svg',
    caseStudy: {
      overview: {
        role: 'Senior Product Designer',
        team: 'CeX design and product team', // TODO: verify
        timeline: 'TODO: add timeline', // TODO: verify
        platforms: 'Interactive web / metaverse experience', // TODO: verify
        tools: 'Figma', // TODO: verify
      },
      problem:
        'Designer Exchange (DeX) is a CeX product for pre-owned designer goods. The team wanted to explore how a shop could feel more immersive and playful than a standard product grid.', // TODO: verify
      goals: ['Design an interactive metaverse store for Designer Exchange.', 'Make browsing feel like walking through a shop.'], // TODO: verify
      metrics: ['Popular Choice Award'],
      research: { methods: ['TODO: add methods'], insights: ['TODO: add insights'] },
      process: [
        { title: 'Concept', body: 'TODO: describe how the store concept was developed.' },
        { title: 'Prototype', body: 'TODO: describe the interactive prototype.' },
      ],
      decisions: [{ title: 'TODO: key decision', body: 'TODO: describe a key design decision.' }],
      gallery: [
        { src: 'gallery-1.svg', alt: 'DeX metaverse store (placeholder)', caption: 'Store entrance. Replace with your screen.' },
        { src: 'gallery-2.svg', alt: 'DeX product shelf (placeholder)', caption: 'Product shelf. Replace with your screen.' },
      ],
      impact: [{ value: '🏆', label: 'Popular Choice Award' }],
      learnings: ['TODO: add learnings.'],
      next: ['TODO: add next steps.'],
    },
  },
  {
    slug: 'revsage',
    name: 'RevSage',
    client: 'RevSage', // TODO: verify client / company
    mark: 'RS',
    tags: ['TODO: add tags', 'Product design'], // TODO: verify
    year: 'TODO: year', // TODO: verify
    role: 'TODO: your role', // TODO: verify
    headline: 'TODO: one outcome headline for RevSage, with a number if you have one.', // TODO: verify
    backdrop: 'sage',
    cover: 'cover-revsage.svg',
    caseStudy: {
      overview: { role: 'TODO', team: 'TODO', timeline: 'TODO', platforms: 'TODO', tools: 'TODO' },
      problem: 'TODO: describe the problem RevSage set out to solve.',
      goals: ['TODO: goal'],
      metrics: ['TODO: metric'],
      research: { methods: ['TODO'], insights: ['TODO'] },
      process: [{ title: 'TODO: step', body: 'TODO: what you did.' }],
      decisions: [{ title: 'TODO: decision', body: 'TODO: why.' }],
      gallery: [{ src: 'gallery-1.svg', alt: 'RevSage screen (placeholder)', caption: 'Replace with your screen.' }],
      impact: [{ value: 'TODO', label: 'TODO outcome' }],
      learnings: ['TODO'],
      next: ['TODO'],
    },
  },
]

export const playground = [
  { title: 'Cart micro-interaction', kind: 'Micro-interaction', image: 'play-1.svg', color: 'butter' },
  { title: 'Chai-timer widget', kind: 'UI concept', image: 'play-2.svg', color: 'sky' },
  { title: 'Bengaluru skyline icons', kind: 'Illustration', image: 'play-3.svg', color: 'coral' },
  { title: 'Onboarding redesign', kind: 'Redesign experiment', image: 'play-4.svg', color: 'sage' },
  { title: 'Meeting-notes empty states', kind: 'Illustration', image: 'play-5.svg', color: 'sky' },
  { title: 'Price-tag toggle', kind: 'Micro-interaction', image: 'play-6.svg', color: 'butter' },
] // TODO: verify, these are placeholder explorations; replace titles and images with your own

export const experience = [
  {
    role: 'Senior Product Designer', org: 'CeX webuy', dates: 'Dec 2021 – Present',
    bullets: [
      'Led UX strategy and execution for CeX’s global e-commerce platforms (iOS, Android, desktop and mobile web), serving the UK, India and **11 other territories**.',
      'Redesigned the website and mobile apps in **6 months**, including a month on-site at London HQ.',
      'Improved average session duration by **17%** and reduced bounce rate by **23%** through data-informed UX iterations and continuous usability testing.',
      'Maintained a comprehensive atomic design system across platforms and markets.',
      'Won the **Popular Choice Award** for an interactive metaverse store for Designer Exchange.',
    ],
  },
  {
    role: 'Product Designer', org: 'MeetMinutes (Insights Machine)', dates: 'Jun 2021 – Nov 2021',
    bullets: [
      'Designed Meetminutes.in, an AI-based meeting summariser web app, **from scratch**.',
      'Led the end-to-end design lifecycle: research, wireframing, prototyping and usability testing.',
    ],
  },
  {
    role: 'UX Designer', org: 'Anand Controls', dates: 'Mar 2021 – Jun 2021',
    bullets: ['Designed the app experience for Anand Controls’ product range.'],
  },
  {
    role: 'Visual Designer', org: 'Paper Saga', dates: 'Apr 2020 – Mar 2021',
    bullets: ['Designed MVPs and visual identities for start-up brands: VAA Tech, Anand Controls, Swadeshi, Ajodah and Flafiaa.'],
  },
  {
    role: 'Developer', org: 'Tata Consultancy Services', dates: 'Oct 2014 – Mar 2020',
    bullets: ['Designed and built solutions for the HRM system of a US-based bank, building a strong technical foundation for working with engineers.'],
  },
]

export const education = [
  { title: 'HFI Certified Usability Analyst™', org: 'Human Factors International' },
  { title: 'Specialization in Design', org: 'CalArts' },
  { title: 'Bachelor of Engineering', org: 'University of Mumbai, 2014' },
]

export const skills = [
  'User research', 'Usability testing', 'Empathy mapping', 'Information architecture', 'Task flows',
  'Wireframing', 'Prototyping', 'Interaction design', 'Design strategy', 'Visual design',
  'Mobile app design', 'Design systems (atomic)', 'Design mentoring', 'Stakeholder alignment',
]
export const tools = ['Figma', 'Sketch', 'Jira', 'Adobe XD', 'InVision']

export const contact = {
  title: 'Let’s build something *intentional*.',
  body: 'Hiring, collaborating or just want design advice? I’d love to hear from you.',
}

export const footer = { text: 'Designed & built with care in Bengaluru', year: 2026 }
