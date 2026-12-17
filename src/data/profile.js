// Every word on the site comes from here. Edit this file to update the portfolio.

export const PROFILE = {
  firstName: 'Arun',
  lastName: 'Kumar',
  fullName: 'Vaddi Arun Kumar',
  title: 'Full-Stack Engineer',
  location: 'Bengaluru, India',
  coords: '12.97° N · 77.59° E',
  email: 'arunsvaddi@gmail.com',
  phone: '+91 79897 59695',
  phoneHref: '+917989759695',
  linkedin: 'https://www.linkedin.com/in/vaddi-arun-238a6222a',
  github: 'https://github.com/Vaddiarun',
  resume: '/Vaddi_Arun_Kumar_Resume.pdf',
  photo: '/arun.webp',
  years: 3.8,

  roles: ['React & Next.js', 'Python FastAPI', 'LLM & RAG features', 'React Native apps', 'Cloud & CI/CD'],

  manifesto:
    'I build the whole product. The interface people touch, the APIs that move the data, and the AI that makes it think. 3.8+ years shipping React, Next.js, TypeScript and React Native, wired to Python FastAPI and LLMs, with Docker pipelines carrying it all to the cloud.',

  stats: [
    { value: 800, suffix: 'K+', label: 'Users on enterprise apps I helped build' },
    { value: 100, suffix: '+', label: 'Industrial devices monitored live' },
    { value: 40, suffix: '%', label: 'Faster release cycles with CI/CD' },
    { value: 25, suffix: '%', label: 'Faster data rendering' },
    { value: 8, suffix: '', label: 'Developers mentored on my team' },
    { value: 3, suffix: '', label: 'Apps on one shared API — GoHomey' },
  ],

  // The full-stack request lifecycle, layer by layer
  stack: [
    {
      id: 'client',
      label: 'Interface',
      kicker: 'What users touch',
      items: ['React.js', 'Next.js · App Router · SSR · SSG', 'TypeScript', 'React Native · Expo', 'Tailwind CSS', 'Vite'],
      note: 'Redux Toolkit · React Query · Context API · Axios',
    },
    {
      id: 'api',
      label: 'API',
      kicker: 'What moves the data',
      items: ['Python FastAPI', 'Pydantic validation', 'Node.js', 'Async REST APIs', 'WebSockets', 'GraphQL'],
      note: 'Real-time streams · typed contracts · error handling',
    },
    {
      id: 'ai',
      label: 'Intelligence',
      kicker: 'What makes it think',
      items: ['OpenAI API', 'Google Gemini API', 'RAG pipelines', 'LangChain', 'Vector databases', 'Streaming LLM responses'],
      note: 'Prompt engineering · embeddings · cost & latency optimisation',
    },
    {
      id: 'cloud',
      label: 'Cloud',
      kicker: 'What keeps it running',
      items: ['Docker', 'Google Cloud Run · Cloud Build · Artifact Registry', 'AWS EC2 · S3 · CloudFront · Amplify', 'Firebase', 'Vercel', 'CI/CD pipelines'],
      note: 'Jest · React Testing Library · ESLint · Lighthouse',
    },
  ],

  experience: [
    {
      company: 'Tredence',
      role: 'Senior Frontend Developer',
      period: 'Jun 2026 — Dec 2026',
      tag: 'Full-stack · AI',
      points: [
        ['Frontend architecture', 'Directed frontend architecture for enterprise data and analytics apps in React, Next.js and TypeScript — shared component libraries, coding standards and code reviews.'],
        ['UI & API integration', 'Engineered accessible components and data-heavy dashboards wired to Python FastAPI services, async REST endpoints, Pydantic validation and WebSocket streams.'],
        ['AI & LLM integration', 'Built LLM chat and assistant interfaces with streaming responses and RAG document search, connected to FastAPI endpoints for prompt orchestration, embeddings and vector search.'],
        ['Cloud migration & CI/CD', 'Moved deployments from AWS EC2 to Google Cloud — Docker containers for frontend and FastAPI services, automated builds and releases through Cloud Build and Cloud Run.'],
        ['Leadership & scale', 'Mentored developers in an 8-member team on API alignment, code quality and release readiness for apps serving 800,000+ users.'],
      ],
    },
    {
      company: 'GND Solutions',
      role: 'Frontend Developer',
      period: 'Sep 2024 — Jun 2026',
      tag: 'Real-time · IoT',
      points: [
        ['Real-time systems', 'Delivered IoT monitoring dashboards in React and TypeScript for live monitoring and control of 100+ industrial devices.'],
        ['API & real-time integration', 'Integrated REST APIs and WebSocket streams to process and visualise live sensor telemetry.'],
        ['Cross-platform mobile', 'Developed a React Native companion app and Python FastAPI endpoints for device telemetry and mobile monitoring.'],
        ['Cloud & deployment', 'Implemented AWS Amplify hosting and automated CI/CD pipelines, cutting deployment time and release cycles by 40%.'],
        ['Components & performance', 'Built a shared library of strongly typed UI components and sped up data rendering by 25% with code-splitting, memoization and Lighthouse fixes — keeping WCAG accessibility.'],
      ],
    },
    {
      company: 'Websort',
      role: 'Frontend Developer',
      period: 'Apr 2023 — Sep 2024',
      tag: 'Web · Performance',
      points: [
        ['UI development', 'Built responsive, pixel-perfect interfaces with React, ES6+, HTML5, CSS3 and Tailwind, consistent across browsers and devices.'],
        ['Component architecture', 'Built modular, reusable components with React Hooks for maintainable, consistent interfaces.'],
        ['API integration', 'Integrated REST APIs for data-driven screens with filtering, pagination and error handling.'],
        ['Core Web Vitals', 'Improved load performance with lazy loading, image optimisation and bundle-size reduction, using DevTools and Lighthouse in Agile sprints.'],
      ],
    },
  ],

  projects: [
    {
      id: 'gohomey',
      index: '01',
      name: 'GoHomey',
      kind: 'Full-stack food marketplace',
      headline: 'Three apps. One API.',
      desc: 'A marketplace connecting customers with verified home chefs — meals, fitness meal subscriptions, pantry orders and social dining. Customer app, Chef app and Admin portal on one shared REST API.',
      points: [
        'Customer app: OTP login, chef discovery, cart, Razorpay checkout, live delivery tracking',
        'Chef app: KYC verification, menus & time slots, fitness subscribers, wallet withdrawals',
        'Admin portal: revenue analytics, dispatch, chef verification, withdrawal processing',
        'Firebase Phone Auth, Google Maps, Mappls, Shadowfax APIs · Expo SecureStore tokens',
      ],
      tech: ['React Native', 'Expo', 'TypeScript', 'React', 'Vite', 'Redux Toolkit', 'React Navigation', 'Tailwind', 'Firebase', 'Razorpay', 'Recharts'],
      visual: 'apps',
    },
    {
      id: 'assistant',
      index: '02',
      name: 'Enterprise AI Assistant',
      kind: 'LLM · RAG · Tredence',
      headline: 'Answers that stream, sources that hold up.',
      desc: 'LLM chat and assistant interfaces for enterprise analytics apps, answering from company documents through retrieval-augmented generation and streaming every token to the UI.',
      points: [
        'Streaming LLM responses in a React / Next.js chat UI',
        'RAG document search: embeddings + vector search',
        'Wired to FastAPI endpoints for prompt orchestration',
        'Part of analytics apps serving 800,000+ users',
      ],
      tech: ['Next.js', 'TypeScript', 'FastAPI', 'Pydantic', 'OpenAI', 'Gemini', 'LangChain', 'Vector DB'],
      visual: 'chat',
    },
    {
      id: 'iot',
      index: '03',
      name: 'IoT Command Center',
      kind: 'Real-time · GND Solutions',
      headline: '100+ machines. Zero refresh.',
      desc: 'A live monitoring and control dashboard for industrial devices, with a React Native companion app for telemetry on the move.',
      points: [
        'WebSocket telemetry streamed into live charts',
        'Remote device control and alerting',
        'FastAPI endpoints behind web and mobile',
        '25% faster rendering after optimisation',
      ],
      tech: ['React', 'TypeScript', 'WebSockets', 'FastAPI', 'React Native', 'AWS Amplify'],
      visual: 'iot',
    },
    {
      id: 'cloud',
      index: '04',
      name: 'EC2 → Cloud Run',
      kind: 'Cloud migration · Tredence',
      headline: 'Same product. New home. Automated.',
      desc: 'Moved frontend and FastAPI services from hand-managed AWS EC2 to containerised Google Cloud Run, with builds and releases running through Cloud Build.',
      points: [
        'Dockerised frontend and API services',
        'Cloud Build pipelines into Artifact Registry',
        'Cloud Run deploys on every release',
        'Release readiness owned with the team',
      ],
      tech: ['Docker', 'Cloud Build', 'Artifact Registry', 'Cloud Run', 'AWS EC2', 'CI/CD'],
      visual: 'pipeline',
    },
  ],

  earlier: [
    { name: 'E-commerce Store', url: 'https://harmonious-mermaid-9d2805.netlify.app/', tech: 'React · Redux · Tailwind' },
    { name: 'Hotel Management', url: 'https://hotelfrontend-ruddy.vercel.app/', tech: 'React · Redux · REST' },
  ],

  education: [
    { year: '2024', title: 'Industry Ready Certification — Full-Stack Development', place: 'NxtWave Disruptive Technologies' },
    { year: '2019 — 2023', title: 'B.Tech, Computer Science & Engineering', place: 'Chadalawada Ramanamma Engineering College', extra: 'CGPA 7.9' },
  ],

  certs: [
    'Software Engineer — HackerRank',
    'Software Development Simulation — Datacom',
    'Node JS — NxtWave',
    'Oracle Certified Associate, MySQL — HackerRank',
    'Python — HackerRank',
    'JavaScript — HackerRank',
    'Data Visualisation — Forage',
    'Developer Foundations — NxtWave',
  ],

  marquee: ['React', 'Next.js', 'TypeScript', 'FastAPI', 'Node.js', 'React Native', 'LLMs', 'RAG', 'WebSockets', 'Docker', 'Cloud Run', 'AWS'],
}
