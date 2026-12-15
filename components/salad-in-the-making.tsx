"use client"

import { useState, type ReactNode } from "react"

/**
 * Animated stand-in for the Salads tab photo while salads are still being developed.
 * Ingredients drop into a bowl one by one, the bowl tosses them, then they're "served"
 * and the loop starts again. Tap / click the bowl to toss it yourself.
 *
 * Pure SVG + CSS (no image or library to load). Respects prefers-reduced-motion.
 * Replaced automatically by real photos once data/menu-images.ts lists any for "salads".
 */

const LOOP_SECONDS = 8
const DROP_STAGGER = 0.3 // seconds between ingredients
const LAND_AT = 9 // % of the loop at which an ingredient lands (relative to its own delay)

const labels = {
  sq: { status: "Në përgatitje", toss: "Përziej sallatën" },
  en: { status: "In the making", toss: "Toss the salad" },
}

type Ingredient = {
  /** toss direction for this piece: x, y (px) and spin */
  hop: [number, number, number]
  /** starting spin while falling */
  spin: number
  shape: ReactNode
}

const leaf = (x: number, y: number, rotate: number, scale: number, fill: string, vein: string) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path
      d="M-36 0 C-30 -12 -22 -20 -10 -19 C-4 -24 6 -22 12 -17 C22 -18 32 -10 36 0 C30 10 22 18 10 17 C4 22 -6 22 -12 17 C-22 18 -31 11 -36 0 Z"
      fill={fill}
    />
    <path d="M-30 0 C-10 -2 10 -2 31 0" stroke={vein} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M-8 -1 L-2 -11 M6 -1 L12 -10 M-8 1 L-2 11 M6 1 L12 10" stroke={vein} strokeWidth="1.5" strokeLinecap="round" />
  </g>
)

const tomato = (x: number, y: number, r: number) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#e53935" />
    <circle r={r * 0.28} cx={-r * 0.35} cy={-r * 0.35} fill="#fff" opacity="0.45" />
    <path d="M0 -12 l3 -4 M0 -12 l-4 -3 M0 -12 l5 0 M0 -12 l-1 -5" stroke="#4f7a28" strokeWidth="2" strokeLinecap="round" transform={`scale(${r / 15})`} />
  </g>
)

const INGREDIENTS: Ingredient[] = [
  { hop: [-30, -36, -60], spin: -100, shape: leaf(126, 182, -32, 0.85, "#689f38", "#9ccc65") },
  { hop: [30, -38, 60], spin: 110, shape: leaf(276, 180, 30, 0.85, "#8bc34a", "#c5e1a5") },
  { hop: [-16, -54, -40], spin: -140, shape: leaf(166, 170, -22, 1.1, "#558b2f", "#7cb342") },
  { hop: [18, -60, 45], spin: 120, shape: leaf(238, 168, 24, 1.05, "#7cb342", "#aed581") },
  { hop: [2, -70, -20], spin: -90, shape: leaf(201, 158, -6, 0.95, "#9ccc65", "#dcedc8") },
  {
    hop: [-22, -48, 160],
    spin: 200,
    shape: (
      <g transform="translate(172 186)">
        <circle r="15" fill="#eef6e2" stroke="#4f7a28" strokeWidth="4" />
        <circle r="8" fill="none" stroke="#c5e1a5" strokeWidth="1.5" strokeDasharray="2 3" />
      </g>
    ),
  },
  { hop: [14, -64, -120], spin: -160, shape: tomato(222, 183, 15) },
  {
    hop: [-6, -76, 180],
    spin: 140,
    shape: <circle cx="194" cy="170" r="13" fill="none" stroke="#f5a623" strokeWidth="6" />,
  },
  { hop: [-26, -40, 90], spin: -110, shape: tomato(150, 190, 12) },
  {
    hop: [24, -44, -90],
    spin: 160,
    shape: (
      <g transform="translate(256 188) rotate(16)">
        <rect x="-9" y="-9" width="18" height="18" rx="3" fill="#fff6e0" stroke="#e8dcc0" strokeWidth="1.5" />
      </g>
    ),
  },
  {
    hop: [8, -58, 200],
    spin: -180,
    shape: (
      <g transform="translate(206 194)">
        <ellipse rx="9" ry="7" fill="#2f2530" />
        <ellipse rx="3.2" ry="2.4" fill="#7a5a70" />
      </g>
    ),
  },
]

const SPARKS = [
  { x: 92, y: 118, fill: "#f5a623", delay: 0 },
  { x: 312, y: 104, fill: "#ffffff", delay: 0.7 },
  { x: 338, y: 168, fill: "#e18b1a", delay: 1.3 },
  { x: 66, y: 172, fill: "#ffffff", delay: 1.9 },
  { x: 258, y: 78, fill: "#f5a623", delay: 2.3 },
]

/** Bowl keyframes: a small dip each time an ingredient lands, then a toss at 50%. */
function bowlKeyframes() {
  const rest = "transform: translateY(0) rotate(0deg)"
  const frames = [`0% { ${rest} }`]
  INGREDIENTS.forEach((_, i) => {
    const p = LAND_AT + ((i * DROP_STAGGER) / LOOP_SECONDS) * 100
    frames.push(`${p.toFixed(2)}% { ${rest} }`)
    frames.push(`${(p + 0.8).toFixed(2)}% { transform: translateY(3px) rotate(0deg) }`)
    frames.push(`${(p + 2.4).toFixed(2)}% { ${rest} }`)
  })
  frames.push(
    `50% { ${rest} }`,
    "51.5% { transform: translateY(2px) rotate(-4deg) }",
    "53% { transform: translateY(-2px) rotate(4deg) }",
    "54.5% { transform: translateY(0) rotate(-2deg) }",
    `56%, 100% { ${rest} }`,
  )
  return `@keyframes sc-bowl { ${frames.join(" ")} }`
}

const css = `
.sc-root { --sc-loop: ${LOOP_SECONDS}s; }
.sc-root .sc-piece { transform-box: fill-box; transform-origin: center; }
.sc-root .sc-drop { animation: sc-drop var(--sc-loop) infinite both; }
.sc-root .sc-hop { animation: sc-hop var(--sc-loop) infinite; }
.sc-root.sc-tossing .sc-tap { animation: sc-tap 0.75s; }
.sc-root .sc-bowl { transform-box: fill-box; transform-origin: 50% 100%; animation: sc-bowl var(--sc-loop) infinite; }
.sc-root .sc-bowl-tap { transform-box: fill-box; transform-origin: 50% 100%; }
.sc-root.sc-tossing .sc-bowl-tap { animation: sc-shake 0.6s ease-in-out; }
.sc-root .sc-ring { transform-box: fill-box; transform-origin: center; animation: sc-spin 36s linear infinite; }
.sc-root .sc-ring-rev { animation-duration: 54s; animation-direction: reverse; }
.sc-root .sc-spark { transform-box: fill-box; transform-origin: center; animation: sc-twinkle 2.6s ease-in-out infinite both; }
.sc-root .sc-dot { animation: sc-pulse 1.6s ease-in-out infinite; }

@keyframes sc-drop {
  0% { transform: translateY(-340px) rotate(var(--spin)); opacity: 0; animation-timing-function: cubic-bezier(.5,0,1,.6); }
  1% { opacity: 1; }
  ${LAND_AT}% { transform: translateY(0) rotate(0deg); animation-timing-function: ease-out; }
  10.5% { transform: translateY(-8px) rotate(0deg); animation-timing-function: ease-in; }
  12%, 78% { transform: translateY(0) rotate(0deg); opacity: 1; animation-timing-function: ease-in; }
  86% { transform: translateY(-70px) rotate(20deg); opacity: 0; }
  100% { transform: translateY(-340px) rotate(var(--spin)); opacity: 0; }
}
@keyframes sc-hop {
  0%, 50% { transform: translate(0, 0) rotate(0deg); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  53.5% { transform: translate(var(--hx), var(--hy)) rotate(var(--hr)); animation-timing-function: cubic-bezier(.6,0,.9,.4); }
  57%, 100% { transform: translate(0, 0) rotate(0deg); }
}
@keyframes sc-tap {
  0% { transform: translate(0, 0) rotate(0deg); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  45% { transform: translate(calc(var(--hx) * 1.3), calc(var(--hy) * 1.5)) rotate(calc(var(--hr) * 2)); animation-timing-function: cubic-bezier(.6,0,.9,.4); }
  100% { transform: translate(0, 0) rotate(0deg); }
}
@keyframes sc-shake {
  0%, 100% { transform: rotate(0deg); }
  20% { transform: rotate(-6deg) translateY(2px); }
  45% { transform: rotate(5deg) translateY(-3px); }
  70% { transform: rotate(-3deg); }
}
@keyframes sc-spin { to { transform: rotate(360deg); } }
@keyframes sc-twinkle {
  0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
  50% { transform: scale(1) rotate(45deg); opacity: 1; }
}
@keyframes sc-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(0.7); }
}
${bowlKeyframes()}

@media (prefers-reduced-motion: reduce) {
  .sc-root * { animation: none !important; }
}
`

export function SaladInTheMaking({ language }: { language: "sq" | "en" }) {
  const t = labels[language]
  const [tossing, setTossing] = useState(false)

  const toss = () => {
    if (tossing) return
    setTossing(true)
    window.setTimeout(() => setTossing(false), 750)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t.toss}
      title={t.toss}
      onClick={toss}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          toss()
        }
      }}
      className={`sc-root absolute inset-0 flex items-center justify-center cursor-pointer outline-none ${tossing ? "sc-tossing" : ""}`}
      style={{
        backgroundColor: "#1f1e1b",
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(225,139,26,0.20), transparent 58%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1.5px)",
        backgroundSize: "100% 100%, 18px 18px",
      }}
    >
      <style>{css}</style>

      <svg
        viewBox="0 40 400 280"
        className="w-[70%] md:w-[56%] lg:w-[74%] max-w-[440px] h-auto -mt-10 lg:-mt-16"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="salad-bowl-grad" x1="0" x2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#e3d4b6" />
          </linearGradient>
          <clipPath id="salad-bowl-clip">
            <path d="M80 190 A120 22 0 0 0 320 190 C316 250 268 292 200 292 C132 292 84 250 80 190 Z" />
          </clipPath>
        </defs>

        {/* "work in progress" rings */}
        <circle className="sc-ring" cx="200" cy="190" r="140" fill="none" stroke="#e18b1a" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="3 11" strokeLinecap="round" />
        <circle className="sc-ring sc-ring-rev" cx="200" cy="190" r="116" fill="none" stroke="#f5a623" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="22 14" />

        {SPARKS.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <path
              className="sc-spark"
              style={{ animationDelay: `${s.delay}s` }}
              d="M0 -8 C1 -2 2 -1 8 0 C2 1 1 2 0 8 C-1 2 -2 1 -8 0 C-2 -1 -1 -2 0 -8 Z"
              fill={s.fill}
            />
          </g>
        ))}

        <ellipse cx="200" cy="304" rx="108" ry="10" fill="#000" opacity="0.35" />

        <g className="sc-bowl-tap">
          <g className="sc-bowl">
            {/* back of the bowl */}
            <ellipse cx="200" cy="296" rx="38" ry="7" fill="#d8c7a6" />
            <ellipse cx="200" cy="190" rx="118" ry="21" fill="#e9dcc3" />
            <ellipse cx="200" cy="195" rx="100" ry="14" fill="#d9c8a7" />
            <path d="M80 190 A120 22 0 0 1 320 190" fill="none" stroke="#e2d3b6" strokeWidth="3" />

            {/* ingredients */}
            {INGREDIENTS.map((item, i) => (
              <g
                key={i}
                className="sc-piece sc-drop"
                style={{ animationDelay: `${i * DROP_STAGGER}s`, ["--spin" as string]: `${item.spin}deg` }}
              >
                <g
                  className="sc-piece sc-hop"
                  style={{
                    ["--hx" as string]: `${item.hop[0]}px`,
                    ["--hy" as string]: `${item.hop[1]}px`,
                    ["--hr" as string]: `${item.hop[2]}deg`,
                  }}
                >
                  <g className="sc-piece sc-tap">{item.shape}</g>
                </g>
              </g>
            ))}

            {/* front of the bowl */}
            <path
              d="M80 190 A120 22 0 0 0 320 190 C316 250 268 292 200 292 C132 292 84 250 80 190 Z"
              fill="url(#salad-bowl-grad)"
            />
            <g clipPath="url(#salad-bowl-clip)">
              <path d="M84 226 Q200 266 316 226" fill="none" stroke="#e18b1a" strokeWidth="8" />
              <path d="M84 240 Q200 280 316 240" fill="none" stroke="#e18b1a" strokeOpacity="0.35" strokeWidth="2" />
            </g>
            <path d="M80 190 A120 22 0 0 0 320 190" fill="none" stroke="#fffdf7" strokeWidth="3" />
          </g>
        </g>
      </svg>

      {/* status chip */}
      <div className="absolute top-4 right-4 lg:top-6 lg:right-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 pointer-events-none">
        <span className="sc-dot block w-2 h-2 rounded-full bg-[#e18b1a]" />
        <span className="text-white text-xs lg:text-sm font-medium">{t.status}</span>
      </div>
    </div>
  )
}
