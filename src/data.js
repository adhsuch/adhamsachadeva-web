// All portfolio content lives here so it is easy to edit.

export const profile = {
  name: 'Adham Sachadeva Purwadi',
  role: 'Student at Institut Teknologi Bandung',
  detail: 'Information Systems & Technology · 5th Semester',
  tagline:
    'An Information Systems & Technology student who loves programming, product development, and exploring AI / prompt engineering.',
  // Profile photo lives in public/profile.jpg
  photo: './profile.jpg',
}

export const cv = './Adham_Sachadeva_Purwadi_CV.pdf'

export const about = [
  "I'm Adham Sachadeva Purwadi, an Information Systems & Technology student at Institut Teknologi Bandung. I enjoy building useful software — from algorithms and desktop apps to web platforms.",
  'Beyond coding, I am active in campus organizations and love learning new things — especially applying AI and prompt engineering to solve real problems.',
]

export const skills = [
  {
    category: 'Languages',
    items: ['C', 'Java', 'Python', 'TypeScript'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'Node.js', 'Express.js', 'JavaFX', 'FastAPI', 'NumPy', 'pandas', 'Matplotlib'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'Prisma'],
  },
  {
    category: 'AI',
    items: ['Prompt Engineering'],
  },
]

export const education = [
  {
    school: 'Institut Teknologi Bandung',
    detail: 'Information Systems & Technology · 5th Semester',
    period: 'Present',
    current: true,
  },
  {
    school: 'MAN 2 Kota Malang',
    detail: 'Senior High School',
    period: '',
  },
  {
    school: 'SMPI Baitul Izzah Nganjuk',
    detail: 'Islamic Junior High School',
    period: '',
  },
  {
    school: 'SD Aisyiyah 1 Nganjuk',
    detail: 'Elementary School',
    period: '',
  },
]

export const projects = [
  {
    name: 'Sia',
    description:
      'A voice companion for Windows that I built to practice speaking English. Hold a hotkey or say "Sia", and she answers out loud, with memory across sessions, an animated avatar, a desktop pet, and screen or webcam vision only when asked. I tuned the local voice model with latency benchmarks and Whisper re-transcription.',
    tags: ['Python', 'Qt', 'OpenAI API', 'OpenCV', 'SQLite'],
    // Private repo, so no link.
  },
  {
    name: 'LangkahBelajar',
    description:
      'A stepwise learning companion for elementary school children with ADHD, dyslexia, and autism. Children practice reading, writing, and counting while a parent or teacher sets targets and reviews progress. Built with a React + TypeScript frontend, Express API, and PostgreSQL, deployed with Docker behind Nginx.',
    tags: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'Docker'],
    link: 'https://github.com/adhsuch/LangkahBelajar',
  },
  {
    name: 'CIVITASK',
    description:
      'A task marketplace for university students: post tasks, bid, hire freelancers, and leave reviews. Includes real-time updates with Socket.IO, JWT auth with email verification and password reset, and a rating system, backed by Prisma and PostgreSQL.',
    tags: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO'],
    link: 'https://github.com/adhsuch/civitask-marketplace',
  },
  {
    name: 'Ship Deck Vehicle Placement',
    description:
      'An AI search project that places vehicles on a ship deck to maximize shipping fees under deck-boundary, overlap, and weight constraints. I implemented Simulated Annealing and ran the Hill Climbing / Simulated Annealing experiments.',
    tags: ['Python', 'Simulated Annealing', 'Hill Climbing'],
    link: 'https://github.com/adhsuch/ship-loading-hc-sa-ga',
  },
  {
    name: 'Nasi Bergizi Pajak',
    description:
      'A JavaFX desktop app that helps families plan healthier, more budget-friendly meals — family profiles, food budgeting, kitchen inventory, and weekly menus. I built the Budget & Shopping Planner module.',
    tags: ['Java', 'JavaFX', 'MySQL'],
    link: 'https://github.com/adhsuch/nasi-bergizi-pajak',
  },
  {
    name: 'Image Watermarking',
    description:
      'A Python tool that embeds binary watermarks into photos using block-level DCT (8×8), then tests how well the mark survives JPEG compression across different quality factors.',
    tags: ['Python', 'DCT', 'Image Processing'],
    link: 'https://github.com/adhsuch/watermarking',
  },
  {
    name: 'For Deeper',
    description:
      'A simple browser-style program written in C, built to carry the interactive narrative of our Algorithm & Programming 1 major project.',
    tags: ['C', 'Makefile'],
    link: 'https://github.com/adhsuch/Tubes-Algoritma-Pemrograman-1-2026',
  },
  {
    name: 'Personal Portfolio',
    description:
      "The site you're looking at — a single-page portfolio built with React + Vite and plain CSS, auto-deployed to GitHub Pages via a GitHub Actions CI/CD pipeline on every push.",
    tags: ['React', 'Vite', 'CI/CD'],
    link: 'https://github.com/adhsuch/adhamsachadeva-web',
  },
]

export const organizations = [
  {
    role: 'Career Development Staff',
    org: 'HMIF ITB',
    period: '2026 / 2027',
    desc: 'Supporting members’ career readiness — curating internship and job opportunities, building industry connections, and helping run career-prep events such as company sessions, CV and interview workshops, and sharing sessions with alumni and professionals.',
  },
  {
    role: 'Sponsorship Division',
    org: 'Wisuda Oktober HMIF',
    period: '2025',
    desc: 'Managed a database of 50+ potential sponsors and coordinated strategic outreach to corporate partners and startups for the graduation event.',
  },
  {
    role: 'Logistics Staff',
    org: 'IMPACT STEI-K',
    period: '2025',
    desc: "Managed the equipment and supplies needed throughout the IMPACT competition's operations, and arranged the gala dinner layout for the winners.",
  },
]

export const contacts = [
  { label: 'Email', value: 'adsa02.asp@gmail.com', href: 'mailto:adsa02.asp@gmail.com' },
  { label: 'WhatsApp', value: '+62 857-3920-7913', href: 'https://wa.me/6285739207913' },
  { label: 'Instagram', value: '@adhamsachadeva', href: 'https://instagram.com/adhamsachadeva' },
  { label: 'GitHub', value: 'github.com/adhsuch', href: 'https://github.com/adhsuch' },
  {
    label: 'LinkedIn',
    value: 'in/adham-sachadeva-purwadi',
    href: 'https://www.linkedin.com/in/adham-sachadeva-purwadi/',
  },
]
