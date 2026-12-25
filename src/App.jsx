import { ReactLenis } from 'lenis/react'
import Horizon from './Horizon.jsx'
import Projects from './Projects.jsx'
import { profile, cv, about, skills, education, organizations, contacts } from './data.js'

const email = contacts.find((c) => c.label === 'Email')
const profiles = ['LinkedIn', 'GitHub'].map((label) => contacts.find((c) => c.label === label))
const logos = {
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  GitHub:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
}
export const external = { target: '_blank', rel: 'noreferrer' }

export function NewTab() {
  return <span className="sr-only"> (opens in new tab)</span>
}

function CvButton({ className = '' }) {
  return (
    <a href={cv} download className={`button cv ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14" />
      </svg>
      Download CV
    </a>
  )
}

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-6 md:px-12">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 text-lg font-bold">
          {/* The two bright collar flaps from the portrait; same mark as public/favicon.svg */}
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className="size-7">
            <path d="M4 7 15 13 13 26ZM28 7 17 13 19 26Z" />
          </svg>
          {profile.nickname}
        </a>
        <nav aria-label="Main" className="flex gap-5 text-sm font-medium md:gap-9 md:text-base">
          <a href="#projects" className="navlink">Projects</a>
          <a href="#about" className="navlink max-md:hidden">About</a>
          <a href="#experience" className="navlink max-[22.49rem]:hidden">Experience</a>
          <a href="#contact" className="navlink">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div aria-hidden="true" className="name">
        <span>Adham Sachadeva</span>
        <span>Adham Sachadeva</span>
      </div>
      <img src="./photos/portrait-night.webp" alt={`Portrait of ${profile.name}`} width="1200" height="1503" fetchPriority="high" className="portrait" />
      <div className="copy">
        <h1 className="display text-[clamp(2rem,6vw,3.25rem)] lg:text-[clamp(2.5rem,min(4.3vw,7.6svh),4.1rem)]">{profile.headline}</h1>
        <p className="mt-4 text-base md:mt-6 md:text-lg">
          <strong className="font-semibold">{profile.name}</strong>
          <span className="block text-mute">{profile.detail}</span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
          <CvButton className="max-md:w-full" />
          {profiles.map((c) => (
            <a key={c.label} href={c.href} {...external} className="button quiet max-md:flex-1">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="size-5">
                <path d={logos[c.label]} />
              </svg>
              {c.label}
              <NewTab />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// Words light up one after another as the paragraph scrolls by (CSS only, see .lit).
function LitText({ children }) {
  const words = children.split(' ')
  return (
    <p className="lit">
      {words.map((word, i) => (
        <span key={i} style={{ '--at': i / words.length }}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

function About() {
  return (
    <section id="about" className="section wrap">
      <h2 className="display heading">About</h2>
      <div className="mt-10 grid items-start gap-12 md:mt-14 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <img src={profile.photo} alt={`${profile.name} on the ITB campus`} width="1056" height="1320" loading="lazy" className="w-full max-w-[17rem] rounded-xl lg:max-w-[22rem]" />
        <div>
          {about.map((text) => (
            <LitText key={text}>{text}</LitText>
          ))}
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold">Education</h3>
              <ul className="mt-5 grid gap-5">
                {education.map((e) => (
                  <li key={e.school}>
                    <p className="font-semibold">{e.school}</p>
                    <p className="text-mute">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold">Tools</h3>
              <dl className="mt-5 grid gap-5">
                {skills.map((s) => (
                  <div key={s.category}>
                    <dt className="font-semibold">{s.category}</dt>
                    <dd className="text-mute">{s.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section wrap">
      <h2 className="display heading">Experience</h2>
      <ul className="mt-10 border-b border-line md:mt-14">
        {organizations.map((o) => (
          <li key={o.role} className="grid gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[8rem_1fr_1.5fr] md:py-10">
            <p className="text-mute tabular-nums md:pt-1">{o.period}</p>
            <div>
              <h3 className="text-xl font-bold md:text-2xl">{o.role}</h3>
              <p className="mt-1 text-mute">{o.org}</p>
            </div>
            <p className="max-w-[62ch] leading-relaxed md:pt-1">{o.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <Horizon />
      <div className="wrap">
        <h2 className="display text-[clamp(3rem,10vw,8.5rem)]">Let’s work together</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 md:mt-14">
          <a href={email.href} className="textlink text-[clamp(1.25rem,2.6vw,2rem)] font-semibold">
            {email.value}
          </a>
          <CvButton />
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8">
          {contacts.filter((c) => c !== email).map((c) => (
            <li key={c.label}>
              <a href={c.href} {...external} className="navlink block">
                {c.label}
                <NewTab />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <ReactLenis root options={{ anchors: true }}>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
    </ReactLenis>
  )
}
