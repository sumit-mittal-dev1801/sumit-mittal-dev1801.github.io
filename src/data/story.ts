export interface Review {
  quote: string;
  stars: 1 | 2 | 3 | 4 | 5;
}

export interface Gain {
  value: string;
  label: string;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  props: string[];
  reviews: Review[];
  reshoot: string;
  audience: { count: string; label: string };
  gains: Gain[];
}

export interface ProductionHouse {
  id: string;
  title: string;
  years: string;
  role: string;
  logline: string;
  movies: Movie[];
}

export interface Original {
  id: string;
  status: string;
  title: string;
  description: string;
  props: string[];
  href?: string;
}

export interface SequelTopic {
  title: string;
  detail: string;
}

export const profile = {
  name: 'Sumit Mittal',
  producers: ['Sumit Mittal'],
  poweredBy: 'Claude',
  tagline:
    'A chemical engineer from IIT (BHU) who became a software engineer, building AI products and the UIs around them.',
  email: 'sumitmittal1801@gmail.com',
  // Served from public/, so it lives at the site root.
  resume: '/Sumit-Mittal-Resume.pdf',
  // Empty links are hidden until a real URL is added.
  links: {
    linkedin: 'https://www.linkedin.com/in/sumit-mittal18012000/',
    github: '',
  },
  filmSchool: 'IIT (BHU) Varanasi · B.Tech, Chemical Engineering · 2018–2022 · 9.19/10',
  posterTagline: 'He traded chemical reactors for React.',
  // Extra-curriculars, as film-festival credits. Kashiyatra is IIT (BHU)'s annual cultural fest.
  festivalCircuit: [
    { role: 'Event Coordinator', festival: "Kashiyatra '20" },
    { role: 'Event Advisor', festival: "Kashiyatra '22" },
  ],
  // Hobbies: what happens between takes.
  betweenTakes: ['Poetry: writing my heart out in verse', 'Badminton', 'Fitness'],
  role: 'Software Development Engineer',
  experience: '4 years · 2 production houses',
  // From the resume. Film sets call the detailed props used in close-ups "hero props";
  // "proficient in" maps to those, "familiar with" to background props.
  props: {
    hero: ['JavaScript', 'TypeScript', 'React', 'Remix', 'Tailwind', 'Zustand', 'Vite', 'Vitest', 'Puppeteer', 'Playwright'],
    background: ['C++', 'PHP', 'Node.js', 'Astro', 'Express', 'NestJS', 'Redux', 'Docker', 'Mastra', 'OpenRouter'],
  },
};

// Audience counts are placeholders until real numbers are available.
export const productionHouses: ProductionHouse[] = [
  {
    id: 'contentstack',
    title: 'Contentstack',
    years: '2025–2026',
    role: 'Software Engineer 2',
    logline: 'AI products for content teams and brands, and the automation behind them.',
    movies: [
      {
        id: 'writerai',
        title: 'WriterAI',
        description:
          'For people who know what they want to say but not how to start or keep going. An AI writing workspace that helps you brainstorm, continue a draft, rewrite in your brand voice and publish to LinkedIn or Contentstack, with your team alongside.',
        props: [
          'React',
          'TypeScript',
          'Vite',
          'Slate (Plate)',
          'Zustand',
          'Tailwind CSS',
          'React Router',
          'React Profiler',
          'Mastra',
          'OpenRouter',
          'NestJS',
          'MongoDB',
          'Redis',
          'Vitest',
          'React Testing Library',
          'Playwright',
        ],
        reviews: [
          { stars: 1, quote: 'Long documents crawl. Typing lags behind my fingers.' },
          { stars: 1, quote: 'The page went unresponsive halfway through a long draft.' },
          { stars: 2, quote: 'Great for writing alone. No way to bring my team in.' },
        ],
        reshoot:
          'Profiled the editor with React Profiler and found it rendered the whole document. Virtualized it to render only what’s on screen, then added teammate invites, comments with replies, Mastra-powered AI editing with keyboard shortcuts, and owner/admin/member permissions.',
        audience: { count: '12K', label: 'writers' },
        gains: [
          { value: '83%', label: 'faster large-doc renders' },
          { value: '44%', label: 'more adoption' },
          { value: '45%', label: 'less writing and editing time' },
        ],
      },
      {
        id: 'pulsar',
        title: 'Pulsar',
        description:
          'For brands that want to know how they show up when buyers ask AI. Pulsar tracks how often and how favourably ChatGPT, Gemini, Perplexity and Claude mention a brand against its competitors, alongside Lighthouse audits of the site itself.',
        props: [
          'React',
          'TypeScript',
          'Vite',
          'Zustand',
          'Tailwind CSS',
          'React Router',
          'Recharts',
          'Web Workers',
          'NestJS',
          'MongoDB',
          'Mastra',
          'Perplexity Sonar',
          'PageSpeed Insights',
          'Vitest',
          'React Testing Library',
        ],
        reviews: [
          { stars: 1, quote: 'My monitor failed again. The site wasn’t even reachable.' },
          { stars: 2, quote: 'So many numbers. Which one am I meant to look at?' },
          { stars: 2, quote: 'The brand list takes forever to load.' },
        ],
        reshoot:
          'Added reachability checks before every monitor run, using direct verification and Perplexity Sonar. Redesigned detail pages around the key KPIs, paginated the APIs with infinite scroll, and tracked setup friction with Web Workers.',
        audience: { count: '3.5K', label: 'brands tracked' },
        gains: [
          { value: '40%', label: 'faster initial loads' },
          { value: '35%', label: 'quicker to read KPIs' },
          { value: 'Most', label: 'repeat failures gone' },
        ],
      },
      {
        id: 'automation',
        title: 'AI & Dev Automation',
        description:
          'For an engineering team buried in handoffs. A set of AI workflows that turn a Jira ticket into a ready pull request, check their own UI changes, and gather customer feedback from Slack.',
        props: ['Claude', 'Claude Artifacts', 'Claude routines', 'Jira', 'Slack'],
        reviews: [
          { stars: 1, quote: 'Half my morning goes into setting up a ticket.' },
          { stars: 2, quote: 'I check every UI change by hand.' },
          { stars: 2, quote: 'Customer feedback is lost somewhere in Slack.' },
        ],
        reshoot:
          'Built a ticket-to-PR workflow that reads Jira context directly, self-verifying UI loops with Claude Artifacts and visual checks, and Claude routines that collect feedback from Slack channels.',
        audience: { count: '60', label: 'engineers' },
        gains: [
          { value: '86%', label: 'less handoff and setup time' },
          { value: '80–85%', label: 'less manual UI checking' },
          { value: '85–90%', label: 'fewer cross-team handoffs' },
        ],
      },
    ],
  },
  {
    id: 'saaslabs',
    title: 'SaaS Labs',
    years: '2022–2024',
    role: 'Software Development Engineer',
    logline: 'Calling and dialer tools for sales and support teams.',
    movies: [
      {
        id: 'apex',
        title: 'Project Apex',
        description:
          'For sales and support teams who spend their day on calls. The next-gen UI for JustCall and SalesDialer, rebuilt on one shared component library.',
        props: [
          'React',
          'TypeScript',
          'Remix',
          'Zustand',
          'Tailwind CSS',
          'Vite',
          'REST APIs',
          'Vitest',
          'React Testing Library',
          'Playwright',
        ],
        reviews: [
          { stars: 2, quote: 'Every screen looks a little different.' },
          { stars: 2, quote: 'Two products, two ways of doing the same thing.' },
        ],
        reshoot:
          'Rebuilt both UIs on 35+ reusable components, integrated 30+ REST APIs, and kept test coverage above 80%.',
        audience: { count: '8K', label: 'customers' },
        gains: [
          { value: '42%', label: 'customer growth' },
          { value: '80%+', label: 'test coverage' },
        ],
      },
      {
        id: 'zoom-bot',
        title: 'The Zoom Bot',
        description:
          'For anyone who can’t take notes and run a call at the same time. A bot that joins your Zoom meeting and records the call and screen activity for you.',
        props: ['Puppeteer', 'Node.js', 'Zoom'],
        reviews: [
          { stars: 1, quote: 'I can’t take notes and run the call at the same time.' },
          { stars: 2, quote: 'I always forget to hit record.' },
        ],
        reshoot: 'Built a Puppeteer bot that joins the Zoom meeting by itself and records the meeting and screen activity.',
        audience: { count: '2K', label: 'meetings recorded' },
        gains: [{ value: '35%', label: 'increase in MRR' }],
      },
    ],
  },
];

export const originals: Original[] = [
  {
    id: 'what-does-this-mean',
    status: 'Released',
    title: 'What does this mean?',
    description:
      'For readers who hit a phrase they don’t understand and don’t want to leave the page. A browser extension that explains highlighted text using the page around it, with follow-up chat.',
    props: ['React', 'TypeScript', 'WXT', 'Browser Extension APIs', 'NestJS', 'Gemini'],
  },
  {
    id: 'billmerge',
    status: 'Coming soon',
    title: 'BillMerge',
    description:
      'One expense, several bills, but Splitwise only lets you attach a single image. BillMerge merges all the bills into one clean image you can attach: Gemini reads the products and prices from each photo, you review them, and it lays everything out with one total.',
    props: [
      'React Native',
      'Expo',
      'TypeScript',
      'Node.js',
      'Zod',
      'Gemini',
      'ML Kit OCR',
      'Tesseract.js',
      'Vitest',
      'Splitwise',
    ],
  },
  {
    // "Snippet Bubble" is a working title until the app has a name.
    id: 'snippet-bubble',
    status: 'Coming soon',
    title: 'Snippet Bubble',
    description:
      'Asking for referrals on LinkedIn, every accepted request meant digging my follow-up message out of an old chat or WhatsApp and switching apps to copy it. Snippet Bubble keeps saved messages and templates in a bubble on the edge of the phone screen, so the right text is one tap away without ever leaving LinkedIn.',
    // Planned stack: the floating bubble needs a native Android overlay, so Expo runs with a custom dev build.
    props: [
      'React Native',
      'Expo',
      'Zustand',
      'MMKV',
      'TypeScript',
      'Kotlin',
      'Android overlay window',
      'Android foreground service',
      'Clipboard',
      'Jest',
      'React Native Testing Library',
    ],
  },
];

export interface CreditPerson {
  name: string;
  linkedin: string;
  title?: string;
}

export interface Credit {
  role: string;
  people: CreditPerson[];
  note?: string;
}

export interface CreditGroup {
  id: string;
  title: string;
  credits: Credit[];
}

// Film roles follow what each person did on the team; their real job title is shown under their name.
export const endCredits: CreditGroup[] = [
  {
    id: 'contentstack',
    title: 'Contentstack',
    credits: [
      {
        role: 'Executive Producer',
        people: [
          {
            name: 'Pradeep Mishra',
            title: 'Engineering Manager',
            linkedin: 'https://www.linkedin.com/in/ipradeepmishra/',
          },
        ],
      },
      {
        role: 'Director',
        people: [
          { name: 'Rahul Pal', title: 'Team Lead', linkedin: 'https://www.linkedin.com/in/rahul-pal-165b75bb/' },
        ],
      },
      {
        role: 'Production Designer',
        people: [
          { name: 'Kishor Muthuraj', title: 'Designer', linkedin: 'https://www.linkedin.com/in/kishor-muthuraj/' },
        ],
      },
      {
        role: 'Co-stars',
        people: [
          {
            name: 'Pankaj Sankhala',
            title: 'Senior Software Engineer 2',
            linkedin: 'https://www.linkedin.com/in/pankaj-sankhala/',
          },
          {
            name: 'Raviteja Namani',
            title: 'Senior Software Engineer 1',
            linkedin: 'https://www.linkedin.com/in/raviteja-namani-2240361b2/',
          },
          {
            name: 'Sriram Jupally',
            title: 'Software Engineer 1',
            linkedin: 'https://www.linkedin.com/in/sriram-jupally/',
          },
        ],
      },
    ],
  },
  {
    id: 'saaslabs',
    title: 'SaaS Labs',
    credits: [
      {
        role: 'Director',
        people: [
          {
            name: 'Mohib Arshi',
            title: 'Team Lead',
            linkedin: 'https://www.linkedin.com/in/mohib-arshi-8791a6191/',
          },
        ],
      },
      {
        role: 'Co-stars',
        people: [
          {
            name: 'Himanshu Bhardwaj',
            title: 'Software Engineer 2',
            linkedin: 'https://www.linkedin.com/in/himanshubhardwaz/',
          },
          {
            name: 'Sharath Chandra Sheripally',
            title: 'Software Development Engineer 2',
            linkedin: 'https://www.linkedin.com/in/tnfssc/',
          },
          {
            name: 'Vaibhav Sharma',
            title: 'Software Development Engineer 2',
            linkedin: 'https://www.linkedin.com/in/vaibhu/',
          },
          {
            name: 'Harsh Raj Gupta',
            title: 'Software Development Engineer 1',
            linkedin: 'https://www.linkedin.com/in/harsh-rajgupta/',
          },
        ],
      },
    ],
  },
  {
    id: 'special-thanks',
    title: 'Special thanks',
    credits: [
      { role: 'AI Co-writer', people: [{ name: 'Claude', linkedin: '' }], note: 'for never asking for a day off' },
    ],
  },
];

export const sequel = {
  title: 'Full Stack',
  summary:
    'After four years on the frontend, I’m learning the rest of the stack: system design, Docker, deployment and CI/CD, and backend with Node and NestJS.',
};
