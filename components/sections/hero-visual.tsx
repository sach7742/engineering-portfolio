'use client'

import { motion, useReducedMotion } from 'framer-motion'

const GEAR = { cx: 150, cy: 402, outer: 78, inner: 66, teeth: 18 }

function gearPath() {
  const { outer, inner, teeth } = GEAR
  const step = (Math.PI * 2) / teeth
  const pts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const p = (r: number, ang: number) => `${(r * Math.cos(ang)).toFixed(2)} ${(r * Math.sin(ang)).toFixed(2)}`
    pts.push(p(inner, a), p(outer, a + step * 0.18), p(outer, a + step * 0.5), p(inner, a + step * 0.68))
  }
  return `M${pts.join(' L')} Z`
}

const BASE = { x: GEAR.cx, y: GEAR.cy }
const JOINT = { x: 250, y: 290 }
const EFFECTOR = { x: 338, y: 246 }

const layers = [
  { x: 400, ys: [96, 150, 204, 258] },
  { x: 462, ys: [122, 177, 232] },
  { x: 520, ys: [150, 204] },
]

const trajectory = `M${EFFECTOR.x} ${EFFECTOR.y} C 360 232, 372 200, ${layers[0].x} 177`

const draw = (delay: number, duration = 1.4) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.2 } },
})

export function HeroVisual() {
  const reduce = useReducedMotion()
  const connections: { x1: number; y1: number; x2: number; y2: number; key: string }[] = []
  layers.slice(0, -1).forEach((layer, li) => {
    const next = layers[li + 1]
    layer.ys.forEach((y1, a) =>
      next.ys.forEach((y2, b) => connections.push({ x1: layer.x, y1, x2: next.x, y2, key: `${li}-${a}-${b}` })),
    )
  })

  return (
    <svg viewBox="0 0 560 560" className="size-full" role="img" aria-labelledby="hero-visual-title">
      <title id="hero-visual-title">
        Diagram: a mechanical gear drives a two-link robot arm whose motion becomes a data trajectory feeding a neural network.
      </title>

      {/* Coordinate frame */}
      <g className="text-line" stroke="currentColor" strokeWidth="1" fill="none">
        <line x1="40" y1="520" x2="540" y2="520" />
        <line x1="40" y1="520" x2="40" y2="30" />
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`tx-${i}`} x1={40 + i * 50} y1="520" x2={40 + i * 50} y2={i % 2 ? 516 : 512} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`ty-${i}`} x1="40" y1={520 - i * 50} x2={i % 2 ? 44 : 48} y2={520 - i * 50} />
        ))}
      </g>
      <g className="fill-muted-foreground font-mono" fontSize="9">
        <text x="532" y="536">x</text>
        <text x="28" y="34">y</text>
        <text x="46" y="536">0</text>
      </g>

      {/* Reach envelope */}
      <motion.path
        d={`M ${BASE.x + 210} ${BASE.y} A 210 210 0 0 0 ${BASE.x + 64} ${BASE.y - 200}`}
        className="stroke-line"
        fill="none"
        strokeDasharray="2 6"
        {...draw(0.2, 1.8)}
      />

      {/* Gear */}
      <g transform={`translate(${GEAR.cx} ${GEAR.cy})`}>
        <g className="anim-spin" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <motion.path d={gearPath()} className="stroke-foreground/70" fill="none" strokeWidth="1" {...draw(0, 2)} />
          <circle r="44" className="stroke-line" fill="none" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3
            return (
              <line key={i} x1={(Math.cos(a) * 18).toFixed(2)} y1={(Math.sin(a) * 18).toFixed(2)} x2={(Math.cos(a) * 44).toFixed(2)} y2={(Math.sin(a) * 44).toFixed(2)} className="stroke-line" />
            )
          })}
        </g>
        <circle r="10" className="fill-background stroke-foreground" />
        <circle r="2.5" className="fill-primary" />
      </g>

      {/* Angle annotation */}
      <path d={`M ${BASE.x + 40} ${BASE.y} A 40 40 0 0 0 ${BASE.x + 30} ${BASE.y - 27}`} className="stroke-primary" fill="none" />
      <text x={BASE.x + 46} y={BASE.y - 12} className="fill-primary font-mono" fontSize="10">θ₁</text>
      <line x1={BASE.x} y1={BASE.y} x2={BASE.x + 110} y2={BASE.y} className="stroke-line" strokeDasharray="3 3" />

      {/* Two-link arm */}
      <motion.path
        d={`M${BASE.x} ${BASE.y} L${JOINT.x} ${JOINT.y} L${EFFECTOR.x} ${EFFECTOR.y}`}
        className="stroke-foreground"
        fill="none"
        strokeWidth="1.5"
        {...draw(0.4)}
      />
      <motion.path
        d={`M${BASE.x + 7} ${BASE.y + 5} L${JOINT.x + 7} ${JOINT.y + 5} M${JOINT.x + 5} ${JOINT.y + 7} L${EFFECTOR.x + 4} ${EFFECTOR.y + 7}`}
        className="stroke-line"
        fill="none"
        {...draw(0.6)}
      />
      <circle cx={JOINT.x} cy={JOINT.y} r="7" className="fill-background stroke-foreground" />
      <text x={JOINT.x + 12} y={JOINT.y + 18} className="fill-muted-foreground font-mono" fontSize="10">θ₂</text>
      <rect x={EFFECTOR.x - 5} y={EFFECTOR.y - 5} width="10" height="10" className="fill-primary" />

      {/* Data trajectory */}
      <motion.path d={trajectory} className="stroke-primary" fill="none" strokeWidth="1.25" strokeDasharray="4 4" {...draw(1.2, 1)} />
      <path d={trajectory} className="anim-dash stroke-primary/50" fill="none" strokeDasharray="2 18" />
      {[0.25, 0.5, 0.75].map((t, i) => (
        <rect key={i} x={EFFECTOR.x + (layers[0].x - EFFECTOR.x) * t - 2} y={EFFECTOR.y - (EFFECTOR.y - 177) * t - 2 - 10 * Math.sin(Math.PI * t)} width="4" height="4" className="fill-foreground/60" />
      ))}

      {/* Neural network */}
      {connections.map((c, i) => (
        <motion.line
          key={c.key}
          x1={c.x1}
          y1={c.y1}
          x2={c.x2}
          y2={c.y2}
          className="stroke-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 + i * 0.03, duration: 0.4 }}
        />
      ))}
      {layers.map((layer, li) =>
        layer.ys.map((y, ni) => (
          <motion.g
            key={`${li}-${ni}`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7 + li * 0.2 + ni * 0.05, duration: 0.4 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <circle cx={layer.x} cy={y} r="8" className="fill-background stroke-foreground/80" />
            <circle
              cx={layer.x}
              cy={y}
              r="3"
              className="anim-pulse fill-primary"
              style={{ animationDelay: `${(li * 3 + ni) * 0.35}s` }}
            />
          </motion.g>
        )),
      )}

      {/* Signal along trajectory */}
      {!reduce && (
        <circle r="3" className="fill-primary">
          <animateMotion dur="3.2s" repeatCount="indefinite" path={trajectory} begin="2.4s" />
        </circle>
      )}

      {/* Annotations */}
      <g className="font-mono" fontSize="9">
        <g className="fill-muted-foreground">
          <text x="70" y="300">01 MECH</text>
          <text x="214" y="350">02 CTRL</text>
          <text x="328" y="282">03 DATA</text>
          <text x="440" y="300">04 AI</text>
        </g>
        <g className="stroke-line">
          <line x1="70" y1="306" x2="110" y2="306" />
          <line x1="214" y1="356" x2="254" y2="356" />
          <line x1="328" y1="288" x2="368" y2="288" />
          <line x1="440" y1="306" x2="470" y2="306" />
        </g>
        <text x="492" y="236" className="fill-primary">f(x)</text>
      </g>
    </svg>
  )
}
