import { useEffect, useState } from 'react'
import WaterBackground from './WaterBackground.jsx'
import { profile, cv, about, skills, education, projects, organizations, contacts } from './data.js'

const email = contacts.find((c) => c.label === 'Email')
const [featured, ...rest] = projects
const external = { target: '_blank', rel: 'noreferrer' }

function NewTab() {
  return <span className="sr-only"> (opens in new tab)</span>
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header data-scrolled={scrolled} className="nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
      <a href="#top" className="font-display flex items-center gap-2.5 text-2xl font-extrabold tracking-tight">
        {/* Same mark as public/favicon.svg */}
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
          <rect width="32" height="32" rx="9" className="fill-ultra" />
          <path
            d="M7 13q4.5-5 9 0t9 0M7 20.5q4.5-5 9 0t9 0"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-paper"
          />
        </svg>
        {profile.nickname}
      </a>
      <nav aria-label="Main" className="flex gap-5 text-fog md:gap-8">
        <a href="#projects" className="underline-grow pb-0.5 hover:text-ink">Projects</a>
        <a href="#experience" className="underline-grow pb-0.5 hover:text-ink">Experience</a>
        <a href="#contact" className="underline-grow pb-0.5 hover:text-ink">Contact</a>
      </nav>
      </div>
    </header>
  )
}

function Hero() {
  const words = profile.headline.split(' ')
  return (
    <section id="top">
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 md:px-10 md:pt-48 md:pb-36">
      <h1 className="font-display text-[clamp(2.75rem,8.5vw,7.5rem)] leading-[0.95] font-black tracking-[-0.03em] text-ultra text-balance">
        {words.map((w, i) => (
          <span key={i} className="rise" style={{ '--i': i }}>
            {w}
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </h1>

      <div data-reveal style={{ '--d': '520ms' }} className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[auto_1fr] md:items-start md:gap-10">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="size-28 rounded-[2rem] object-cover md:size-36"
        />
        <div className="max-w-[60ch]">
          <p className="text-xl font-bold">{profile.name}</p>
          <p className="text-fog">{profile.detail}</p>
          {about.map((p) => (
            <p key={p} className="mt-4 text-lg leading-relaxed text-pretty">{p}</p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={email.href}
              className="press rounded-full bg-ultra px-6 py-3 font-bold text-on-ultra"
            >
              Email me
            </a>
            <a href={cv} download className="press rounded-full bg-lilac px-6 py-3 font-bold">
              Download CV
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} data-reveal className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
      {children}
    </h2>
  )
}

function Stack({ tags }) {
  return <p className="mt-3 text-sm text-fog">{tags.join(', ')}</p>
}

function Projects() {
  return (
    <section aria-labelledby="projects" className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <SectionTitle id="projects">Things I have built</SectionTitle>

      <article data-reveal className="sia mt-10 rounded-[2.5rem] bg-lilac p-8 md:p-12">
        <p className="font-semibold text-ultra">What I use every day</p>
        <h3 className="font-display mt-2 flex items-center gap-4 text-5xl font-black tracking-tight md:text-6xl">
          {featured.name}
          <span className="voice" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ '--i': i }} />)}
          </span>
        </h3>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-pretty">{featured.description}</p>
        <Stack tags={featured.tags} />
        {!featured.link && <p className="mt-1 text-sm text-fog">Private repository.</p>}
      </article>

      <ul className="mt-6">
        {rest.map((p, i) => (
          <li
            key={p.name}
            data-reveal
            style={{ '--d': `${(i % 3) * 60}ms` }}
            className="row grid gap-2 border-b border-line py-8 md:grid-cols-[16rem_1fr] md:gap-10"
          >
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {p.link ? (
                <a href={p.link} {...external} className="underline-grow pb-0.5">
                  {p.name}
                  <NewTab />
                </a>
              ) : (
                p.name
              )}
            </h3>
            <div className="max-w-[62ch]">
              <p className="leading-relaxed text-pretty">{p.description}</p>
              <Stack tags={p.tags} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Rows({ items }) {
  return (
    <ul className="mt-8">
      {items.map((it, i) => (
        <li
          key={it.title}
          data-reveal
          style={{ '--d': `${i * 60}ms` }}
          className="grid gap-1 border-b border-line py-6 md:grid-cols-[10rem_1fr] md:gap-10"
        >
          <p className="text-fog tabular-nums">{it.period}</p>
          <div className="max-w-[62ch]">
            <p className="font-bold">{it.title}</p>
            {it.body && <p className="mt-1 leading-relaxed text-pretty text-fog">{it.body}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

function Experience() {
  return (
    <section aria-labelledby="experience" className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <SectionTitle id="experience">Where I have helped</SectionTitle>
      <Rows
        items={organizations.map((o) => ({
          title: `${o.role}, ${o.org}`,
          period: o.period,
          body: o.desc,
        }))}
      />
    </section>
  )
}

function Background() {
  return (
    <section aria-labelledby="background" className="mx-auto max-w-6xl px-6 py-16 md:px-10">
      <SectionTitle id="background">Background</SectionTitle>
      <div data-reveal className="mt-8 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-bold">Education</h3>
          <ul className="mt-4 space-y-3">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-bold">{e.school}</p>
                <p className="text-fog">
                  {e.detail}
                  {e.period && `, ${e.period.toLowerCase()}`}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold">Tools I work with</h3>
          <dl className="mt-4 space-y-3">
            {skills.map((s) => (
              <div key={s.category}>
                <dt className="font-bold">{s.category}</dt>
                <dd className="text-fog">{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const others = contacts.filter((c) => c.label !== 'Email')
  return (
    <section aria-labelledby="contact" className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:px-10">
      <SectionTitle id="contact">Let's talk</SectionTitle>
      <p className="mt-4 max-w-[52ch] text-lg text-fog">
        Email is the fastest way to reach me. I am open to internships and project collaboration.
      </p>
      <a
        href={email.href}
        className="font-display underline-grow mt-8 inline-block text-[clamp(1.6rem,5vw,3.5rem)] font-black tracking-tight break-all text-ultra"
      >
        {email.value}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        {others.map((c) => (
          <li key={c.label}>
            <a href={c.href} {...external} className="underline-grow pb-0.5">
              <span className="text-fog">{c.label}</span> {c.value}
              <NewTab />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-16 text-sm text-fog">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.dataset.shown = ''
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <WaterBackground />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Background />
        <Contact />
      </main>
    </>
  )
}
