"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "wifi-off": "disconnect" | "jam" | "collapse"
  }
}

/** The arcs' shared centre, the middle of the dot. */
const CY = 20
const fmt = (n: number) => String(Math.round(n * 1000) / 1000)

/** A true arc of radius r over the dot, a quarter turn wide (45° either side of straight up). */
function arc(r: number) {
  const d = r * Math.SQRT1_2
  return `M${fmt(12 - d)} ${fmt(CY - d)}A${r} ${r} 0 0 1 ${fmt(12 + d)} ${fmt(CY - d)}`
}

/** Inner to outer, the arcs of `wifi`. Each pivots on the dot: `origin` is the dot's height in the arc's own box. */
const ARCS = [5, 9.5, 14].map((r, i) => ({
  part: `arc-${i + 1}`,
  d: arc(r),
  origin: `50% ${fmt((r / (r - r * Math.SQRT1_2)) * 100)}%`,
}))

const sel = (part: string) => `[data-part=${part}]`

/** A dimmed bar: still there, just not lit. */
const DIM = 0.2

/**
 * The `wifi`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on with the slash, and the signal only ever moves behind it.
 */
function Drawing() {
  const mask = `wifi-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        {/* a router's arcs are round, so they are true arcs */}
        {ARCS.map(({ part, d, origin }) => (
          <path key={part} data-part={part} d={d} style={pivot(origin)} />
        ))}
        <rect
          data-part="dot"
          x="10.5"
          y={CY - 1.5}
          width="3"
          height="3"
          fill={slot.primary}
          stroke="none"
          style={pivot("50% 50%")}
        />
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: signal (primary), slash (accent). */
export const WifiOff = createAnimatedIcon({
  name: "wifi-off",
  family: "wifi",
  category: "devices",
  keywords: ["offline", "no internet", "disconnected", "no signal", "no connection", "airplane mode", "network error"],
  slots: { primary: "signal", accent: "slash" },
  defaultVariant: "disconnect",
  variants: {
    // the slash lifts and the full signal shows; the slash strikes across again and the bars it cuts go dark,
    // outermost first, then settle back
    disconnect: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            sel("slash"),
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.3, 0.34, 1], ease: "easeOut" },
          ),
          animate(
            sel("slash"),
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.14, 0.56, 1], ease: ["linear", "linear", ease.inOut, "linear"] },
          ),
          ...[...ARCS].reverse().map(({ part }, i) =>
            animate(
              sel(part),
              { opacity: [1, 1, DIM, DIM, 1], scale: [1, 1.05, 0.94, 0.94, 1] },
              { duration: seconds, times: [0, 0.38 + i * 0.07, 0.5 + i * 0.07, 0.78, 1], ease: "easeInOut" },
            ),
          ),
          animate(
            sel("dot"),
            { scale: [1, 1.25, 1, 0.7, 1] },
            { duration: seconds, times: [0, 0.2, 0.5, 0.72, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // interference: the bars are jerked sideways out of step, like a picture losing sync, and the slash rattles
    jam: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...ARCS.map(({ part }, i) => {
            const reach = [1.1, -0.9, 0.5][i]!
            return animate(
              sel(part),
              { x: [0, 2, -2, 1.5, -1, 0].map((v) => v * reach), opacity: [1, 0.4, 1, 0.3, 1, 1] },
              { duration: seconds, ease: "easeInOut" },
            )
          }),
          animate(sel("slash"), { rotate: [0, 5, -5, 4, -2, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the signal caves in: the bars fold down into the dot one inside the other, then ripple back out of it
    collapse: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...ARCS.map(({ part }, i) =>
            animate(
              sel(part),
              { scale: [1, 0.25, 0.25, 1.06, 1], opacity: [1, 0, 0, 1, 1] },
              {
                duration: seconds,
                times: [0, 0.4 - i * 0.05, 0.46 + i * 0.07, 0.72 + i * 0.07, 1],
                ease: ["easeIn", "linear", "easeOut", "easeInOut"],
              },
            ),
          ),
          animate(
            sel("dot"),
            { scale: [1, 0.8, 1.5, 0.9, 1] },
            { duration: seconds, times: [0, 0.2, 0.44, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
