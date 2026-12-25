import { useEffect, useRef, useState } from 'react'

// Real result from the ship-loading repo: simulated annealing, run 1, seed 42,
// 1,000 iterations on an 8 x 12 deck. Each layout entry is [x, y, width, length] in
// deck cells; a missing one means the vehicle was left ashore. Fees in million rupiah.
const fees = {
  V01: 80, V02: 115, V03: 145, V04: 65, V06: 48, V07: 95, V08: 72,
  V09: 108, V10: 62, V11: 160, V12: 135, V13: 84, V15: 195,
}
const layouts = {
  start: {
    V06: [2, 2, 1, 3], V07: [3, 6, 3, 2], V08: [6, 4, 2, 2], V09: [6, 0, 2, 3],
    V10: [1, 6, 1, 4], V11: [3, 0, 3, 3], V13: [3, 4, 2, 2], V15: [4, 8, 3, 4],
  },
  best: {
    V01: [3, 0, 3, 2], V02: [4, 5, 4, 2], V03: [1, 2, 3, 3], V04: [4, 8, 2, 2], V07: [5, 3, 3, 2],
    V08: [6, 1, 2, 2], V09: [2, 5, 2, 3], V10: [0, 6, 1, 4], V12: [6, 8, 2, 4],
  },
}
const total = (name) => Object.keys(layouts[name]).reduce((sum, id) => sum + fees[id], 0)
const CELL = 40

export default function ShipDeck() {
  const [name, setName] = useState('start')
  const ref = useRef(null)

  // Load the best layout once the deck is well in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setName('best')
      },
      { threshold: 0.8 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <figure ref={ref} className="flex h-full flex-col justify-between gap-3 p-4 md:p-8">
      {/* The deck is drawn lengthwise, bow to the right. */}
      <svg viewBox="-12 -12 600 344" role="img" aria-label={`Ship deck seen from above, ${name === 'best' ? 'best layout found' : 'starting layout'}, worth ${total(name)} million rupiah. The paler the vehicle, the higher its fee.`} className="min-h-0 w-full flex-1">
        <path d="M0-10H480C530-10 566 90 584 160 566 230 530 330 480 330H0A10 10 0 0 1-10 320V0A10 10 0 0 1 0-10Z" fill="none" stroke="var(--color-mute)" strokeWidth="2" />
        {Object.keys(fees).map((id) => {
          const spot = layouts[name][id]
          const [x, y, w, l] = spot ?? layouts[name === 'best' ? 'start' : 'best'][id]
          const light = (fees[id] - 48) / (195 - 48)
          return (
            <g key={id} className="vehicle" style={{ opacity: spot ? 1 : 0, transform: `translate(${y * CELL}px, ${x * CELL}px)` }}>
              <rect
                x="2" y="2" width={l * CELL - 4} height={w * CELL - 4} rx="4"
                fill={`color-mix(in oklab, var(--color-paper) ${Math.round(40 + light * 60)}%, var(--color-line))`}
              />
              <text x={(l * CELL) / 2} y={(w * CELL) / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--color-ink)" className="max-sm:hidden">
                {fees[id]}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <span className="font-semibold tabular-nums">
          {total(name)} million rupiah <span className="font-normal text-mute max-md:hidden">in shipping fees</span>
        </span>
        <span className="flex gap-1">
          {[['start', 'Starting layout'], ['best', 'Best found']].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={name === key} onClick={() => setName(key)} className="toggle">
              {label}
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  )
}
