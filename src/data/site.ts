export interface ProjectFigure {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  status: 'Live';
  liveUrl: string;
  repoUrl: string;
  summary: string;
  detail: string;
  constraint: string;
  stack: string;
  primaryFigures: [ProjectFigure, ProjectFigure];
  secondaryFigures: [ProjectFigure, ProjectFigure];
}

export interface WritingEntry {
  dateLabel: string;
  isoDate: string;
  title: string;
  url: string;
  note: string;
  source: 'DEV';
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (!path || path === '/') return normalizedBase;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

export const SITE = {
  url: 'https://ramantiwari.me',
  name: 'Raman Tiwari',
  wordmark: 'Raman Tiwari',
  handle: '@ramantiw45',
  role: 'Backend + AI engineer',
  location: 'Mumbai',
  timezoneLabel: 'Mumbai · IST',
  statusLabel: 'Open to roles + collaborations',
  headline: 'Peeling back abstractions to build better software.',
  description:
    "Hi, I'm Raman Tiwari, a Computer Engineering student at Mumbai University in Mumbai. Focused on Java Full Stack development, backend system architecture, and cloud infrastructure.",
  aboutParagraphs: [
    "Hi, I'm Raman Tiwari, a Computer Engineering student at Mumbai University in Mumbai.",
    'I focus on Java Full Stack development, backend system architecture, and cloud infrastructure. Rather than treating frameworks and cloud services as black boxes, I like digging into how things actually work underneath—whether that’s JVM memory mechanics, distributed tracing in microservices, network packets, or how applications are deployed and scaled in production.',
    'Lately, I’ve been building with PostgreSQL, WebSockets, Docker, and AWS, while sharpening my core problem-solving skills through Data Structures and Algorithms in Java. I also enjoy tinkering with Linux environments, CLI tooling, and AI-assisted development workflows to build faster and cleaner.',
    'I’m always looking to build practical, deployable software and understand the systems—both local and cloud—that power it.',
  ],
  email: 'work.ramantiwari@gmail.com',
  emailHref: 'mailto:work.ramantiwari@gmail.com',
  sayHiHref: 'mailto:work.ramantiwari@gmail.com?subject=Hi%20Raman',
  githubUrl: 'https://github.com/ramantiw45',
  xUrl: 'https://x.com/ramantiw45',
  linkedinUrl: 'https://linkedin.com/in/ramantiw45',
  devUrl: 'https://dev.to/ramantiw45',
  copyright: '© 2026 Raman Tiwari · @ramantiw45',
} as const;

export const NAV_ITEMS = [
  { label: 'About', href: '/' },
  { label: 'Work', href: '/work/' },
  { label: 'Updates', href: '/MyUpdates/' },
  { label: 'Writing', href: '/writing/' },
] as const;

export const FACTS = [
  {
    key: 'Studying',
    value: 'B.E. Computer Engineering',
    sub: 'TCET Mumbai · Sept 2024 – June 2028 · third year',
  },
  {
    key: 'Focus',
    value: 'Java Full Stack + cloud',
    sub: 'Backend architecture & infrastructure',
  },
  {
    key: 'Open to',
    value: 'Roles + collaborations',
    sub: 'work.ramantiwari@gmail.com',
    href: 'mailto:work.ramantiwari@gmail.com',
  },
] as const;

export const SKILLS_ROW_ONE = [
  { label: 'Java', icon: 'java' },
  { label: 'C++', icon: 'cplusplus' },
  { label: 'Python', icon: 'python' },
  { label: 'JavaScript', icon: 'javascript' },
  { label: 'TypeScript', icon: 'typescript' },
  { label: 'Astro', icon: 'astro' },
  { label: 'HTML5', icon: 'html5' },
  { label: 'CSS', icon: 'css' },
  { label: 'SQL', icon: 'sql' },
  { label: 'AWS', icon: 'aws' },
  { label: 'Azure', icon: 'azure' },
  { label: 'Linux', icon: 'linux' },
  { label: 'Git', icon: 'git' },
] as const;

export const SKILLS_ROW_TWO = [
  { label: 'GitHub', icon: 'github' },
  { label: 'VS Code', icon: 'vscode' },
  { label: 'IntelliJ IDEA', icon: 'intellijidea' },
  { label: 'Eclipse', icon: 'eclipse' },
  { label: 'Zed', icon: 'zed' },
  { label: 'OpenCode', icon: 'opencode' },
  { label: 'Antigravity', icon: 'antigravity' },
  { label: 'Cline', icon: 'cline' },
  { label: 'MCPs', icon: 'mcps' },
  { label: 'OpenRouter', icon: 'openrouter' },
  { label: 'Groq', icon: 'groq' },
  { label: 'Jira', icon: 'jira' },
] as const;

export const SKILLS_CATEGORIES = [
  {
    category: 'Languages',
    items: [
      { label: 'Java', icon: 'java' },
      { label: 'C++', icon: 'cplusplus' },
      { label: 'Python', icon: 'python' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    category: 'Web & Data',
    items: [
      { label: 'Astro', icon: 'astro' },
      { label: 'HTML5', icon: 'html5' },
      { label: 'CSS', icon: 'css' },
      { label: 'SQL', icon: 'sql' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      { label: 'AWS', icon: 'aws' },
      { label: 'Azure', icon: 'azure' },
      { label: 'Linux', icon: 'linux' },
    ],
  },
  {
    category: 'Editors & IDEs',
    items: [
      { label: 'VS Code', icon: 'vscode' },
      { label: 'IntelliJ IDEA', icon: 'intellijidea' },
      { label: 'Eclipse', icon: 'eclipse' },
      { label: 'Zed', icon: 'zed' },
    ],
  },
  {
    category: 'AI Workflow',
    items: [
      { label: 'OpenCode', icon: 'opencode' },
      { label: 'Antigravity', icon: 'antigravity' },
      { label: 'Cline', icon: 'cline' },
      { label: 'MCPs', icon: 'mcps' },
      { label: 'OpenRouter', icon: 'openrouter' },
      { label: 'Groq', icon: 'groq' },
    ],
  },
  {
    category: 'Version Control & Collaboration',
    items: [
      { label: 'Git', icon: 'git' },
      { label: 'GitHub', icon: 'github' },
      { label: 'Jira', icon: 'jira' },
    ],
  },
] as const;

export const PROJECTS: Project[] = [
  {
    id: 'docspecs',
    index: '01',
    name: 'DocSpecs',
    status: 'Live',
    liveUrl: 'https://d2gr8b370v0hxu.cloudfront.net',
    repoUrl: 'https://github.com/ramantiw45/DocSpecs',
    summary:
      'Serverless invoice extraction on AWS with a side-by-side verification desk and a hard page meter.',
    detail:
      'Asynchronous multi-page pipeline where one five-page PDF produces five invoices with none discarded. A SHA-256 hash cache replays repeated files for $0.00, and the React verification desk sits behind a Cognito login.',
    constraint: 'Refuses to bill a page twice and states the meter before processing.',
    stack: 'Python 3.12 · Lambda · Textract · DynamoDB · S3 · CloudFront OAC · CDK · React desk',
    primaryFigures: [
      { value: '$0.00', label: '/ mo idle' },
      { value: '$0.01', label: '/ page' },
    ],
    secondaryFigures: [
      { value: '99.94%', label: 'confidence' },
      { value: '$0.05', label: '/ 5-page PDF' },
    ],
  },
  {
    id: 'udhaar-book',
    index: '02',
    name: 'Udhaar Book',
    status: 'Live',
    liveUrl: 'https://udhaar-book.onrender.com',
    repoUrl: 'https://github.com/ramantiw45/UdhaarBook',
    summary:
      "Photograph a shop's handwritten khata, confirm each line, get balances and WhatsApp reminders in en / hi / mr.",
    detail:
      'Runs PP-OCRv6 via ONNX alongside four open-weight Gemma 4 / Qwen lanes and a deterministic fallback. Zero required API keys, built so a shopkeeper can review every extracted line before balances update.',
    constraint: 'Refuses to write to the ledger before a human confirms each line.',
    stack: 'FastAPI · SQLite · PP-OCRv6 ONNX · Gemma 4 / Qwen · deterministic fallback',
    primaryFigures: [
      { value: '0', label: 'API keys' },
      { value: '4', label: 'open-weight lanes' },
    ],
    secondaryFigures: [
      { value: '3', label: 'reminder languages' },
      { value: 'Confirm', label: 'before ledger write' },
    ],
  },
  {
    id: 'sloth-ledger',
    index: '03',
    name: 'Sloth Ledger',
    status: 'Live',
    liveUrl: 'https://sloth-ledger.onrender.com',
    repoUrl: 'https://github.com/ramantiw45/SlothLedger',
    summary: 'A ledger of minutes reclaimed: the model judges, the database counts.',
    detail:
      'Built on Python stdlib with Qwen via Groq handling classification and a Tiger Cloud / TimescaleDB hypertable plus continuous aggregate owning the arithmetic. Hosted on Render.',
    constraint: 'Lets the model have an opinion, never lets it own a number.',
    stack: 'Python stdlib · Qwen via Groq · Tiger Cloud / TimescaleDB · Render',
    primaryFigures: [
      { value: '15 min', label: 'reclaimed / week' },
      { value: '8', label: 'cards on tray' },
    ],
    secondaryFigures: [
      { value: 'Qwen', label: 'handles judgment' },
      { value: 'SQL', label: 'owns arithmetic' },
    ],
  },
  {
    id: 'sill',
    index: '04',
    name: 'Sill',
    status: 'Live',
    liveUrl: 'https://ramantiw45.github.io/Weather-App/',
    repoUrl: 'https://github.com/ramantiw45/Weather-App',
    summary: "Weather told the way you'd tell a roommate — keyless, accountless, static.",
    detail:
      'A single static page powered by Open-Meteo and BigDataCloud that remembers your place locally without creating an account or storing API keys. Built at MLH Global Hack Week.',
    constraint: 'No keys, no accounts — weather written as a plain sentence.',
    stack: 'Static HTML / CSS / JS · Open-Meteo · BigDataCloud',
    primaryFigures: [
      { value: '3-day', label: 'outlook' },
      { value: '0', label: 'keys / accounts' },
    ],
    secondaryFigures: [
      { value: '1', label: 'static page' },
      { value: 'Local', label: 'place memory' },
    ],
  },
];

export const MEASURED_STATS = [
  { value: '$0.00', unit: '/ MO', label: 'Idle on AWS · DocSpecs' },
  { value: '0', unit: 'API KEYS', label: '4 open-weight lanes · Udhaar Book' },
  { value: '15 min', unit: '/ WEEK', label: 'Reclaimed · Sloth Ledger' },
  { value: '0', unit: 'KEYS', label: '1 static page · Sill' },
] as const;

export const WRITING: WritingEntry[] = [
  {
    dateLabel: '24 Oct 2026',
    isoDate: '2026-10-24',
    title: 'Sloth Ledger: the model has an opinion, the ledger has the numbers',
    url: 'https://dev.to/ramantiw45/sloth-ledger-the-model-has-an-opinion-the-ledger-has-the-numbers-22gc',
    note: 'Separating LLM judgment from TimescaleDB arithmetic in a ledger of minutes reclaimed.',
    source: 'DEV',
  },
  {
    dateLabel: '18 Oct 2026',
    isoDate: '2026-10-18',
    title: 'Udhaar Book: photograph the khata, get the udhaar back',
    url: 'https://dev.to/ramantiw45/udhaar-book-photograph-the-khata-get-the-udhaar-back-5bej',
    note: 'Photographing a handwritten khata with human line confirmation and en / hi / mr reminders.',
    source: 'DEV',
  },
  {
    dateLabel: '08 Oct 2026',
    isoDate: '2026-10-08',
    title: 'I planned a walk in 60 seconds, then walked for two hours',
    url: 'https://dev.to/ramantiw45/i-planned-a-walk-in-60-seconds-then-walked-for-two-hours-open-weight-ai-no-gpu-248o',
    note: 'A walk-planning field note built with open-weight AI and no GPU.',
    source: 'DEV',
  },
];
