import { useRef, useState } from 'react'
import ShipDeck from './ShipDeck.jsx'
import { NewTab, external } from './App.jsx'
import { projects } from './data.js'

const large = projects.filter((p) => p.image || p.demo || p.line)
const small = projects.filter((p) => !large.includes(p))

function Slide({ project }) {
  if (project.demo) return <ShipDeck />
  if (project.image) {
    return <img {...project.image} loading="lazy" draggable="false" className="size-full object-cover object-left-top" />
  }
  return (
    <div className="flex h-full flex-col justify-between p-6 md:flex-row md:items-end md:p-12">
      <p aria-hidden="true" className="outline-name text-[calc(var(--slide)*0.38)]">{project.name}</p>
      <p className="text-xl leading-snug font-medium text-balance md:max-w-[15ch] md:text-3xl">{project.line}</p>
    </div>
  )
}

function Arrow({ label, flip, ...props }) {
  return (
    <button type="button" aria-label={label} className="button quiet arrow" {...props}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`size-5 ${flip ? '-scale-x-100' : ''}`}>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    </button>
  )
}

function Gallery() {
  const strip = useRef(null)
  const [active, setActive] = useState(0)

  // Slides all have the same width, so the distance between two neighbours is one step.
  const step = () => strip.current.children[1].offsetLeft - strip.current.children[0].offsetLeft
  const go = (i) => strip.current.scrollTo({ left: Math.max(0, Math.min(i, large.length - 1)) * step() })
  const onKeyDown = (e) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!move) return
    e.preventDefault()
    go(active + move)
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Main projects" onKeyDown={onKeyDown}>
      <div className="wrap flex items-end justify-between gap-6">
        <h2 className="display heading">Projects</h2>
        <div className="flex items-center gap-3">
          <p aria-live="polite" className="mr-2 text-mute tabular-nums">
            <span className="sr-only">{large[active].name}, </span>
            {active + 1} of {large.length}
          </p>
          <Arrow label="Previous project" flip aria-disabled={active === 0} onClick={() => go(active - 1)} />
          <Arrow label="Next project" aria-disabled={active === large.length - 1} onClick={() => go(active + 1)} />
        </div>
      </div>

      <div
        ref={strip}
        tabIndex={0}
        aria-label="Project screenshots, use the left and right arrow keys"
        role="group"
        data-lenis-prevent-horizontal
        onScroll={() => setActive(Math.round(strip.current.scrollLeft / step()))}
        className="strip"
      >
        {large.map((p, i) => (
          <div key={p.name} data-active={i === active} onClick={() => i !== active && go(i)} className="slide">
            <Slide project={p} />
          </div>
        ))}
      </div>

      {/* Every caption shares one grid cell, so the page does not jump when the project changes. */}
      <div className="wrap grid">
        {large.map((p, i) => (
          <article key={p.name} data-active={i === active} className="caption">
            <div>
              <h3 className="display text-3xl md:text-4xl">{p.name}</h3>
              <p className="mt-3 text-mute">{p.tags.join(', ')}</p>
            </div>
            <div className="max-w-[62ch]">
              <p className="text-base leading-relaxed md:text-lg">{p.description}</p>
              {p.link ? (
                <a href={p.link} {...external} className="textlink mt-3">
                  View code on GitHub
                  <NewTab />
                </a>
              ) : (
                <p className="mt-3 py-2.5 text-mute">The code is in a private repository.</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Gallery />
      <div className="wrap mt-20 md:mt-28">
        <h3 className="text-2xl font-bold tracking-tight">More projects</h3>
        <ul className="mt-6 border-b border-line">
          {small.map((p) => (
            <li key={p.name} className="grid gap-x-12 gap-y-2 border-t border-line py-6 md:grid-cols-[1fr_2fr_auto]">
              <h4 className="text-lg font-semibold">{p.name}</h4>
              <p className="max-w-[62ch] leading-relaxed text-mute">{p.description}</p>
              <a href={p.link} {...external} className="textlink self-start md:-mt-2">
                View code
                <span className="sr-only"> for {p.name}</span>
                <NewTab />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
