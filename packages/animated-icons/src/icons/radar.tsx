"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    radar: "sweep" | "lock" | "tilt"
  }
}

/** The scope's centre: the sweep turns about it. */
const C = 12
/** Where the sweep points at rest, clockwise from straight up. */
const REST = 45
const fmt = (n: number) => String(Math.round(n * 1000) / 1000)

/** A point `r` out from the centre at `deg` clockwise from straight up. */
function polar(deg: number, r: number) {
  const a = (deg * Math.PI) / 180
  return { x: C + r * Math.sin(a), y: C - r * Math.cos(a) }
}

/** The fading trail behind the sweep: a 40° wedge, flat-edged. */
const tail = polar(-40, 9)
const TRAIL = `M${C} ${C}V${C - 9}L${fmt(tail.x)} ${fmt(tail.y)}Z`

/**
 * Echoes in the band between the range ring and the rim, by bearing. The first is always on the scope; the
 * other two only show once the sweep has passed them.
 */
const BLIPS = [130, 220, 310].map((deg, i) => {
  const { x, y } = polar(deg, 7)
  return { part: `blip-${i + 1}`, deg, x: fmt(x - 1), y: fmt(y - 1), resting: i === 0 }
})

const sel = (part: string) => `[data-part=${part}]`

/** Wind-up before the sweep: it rocks back this far, then turns a full circle. */
const WIND = 20
const WIND_AT = 0.15

/** How far the sweep turns from rest to point at the resting echo. */
const LOCK = BLIPS[0]!.deg - REST

/** 2 colors: scope and range ring (primary), sweep, trail and echoes (accent). */
export const Radar = createAnimatedIcon({
  name: "radar",
  category: "navigation",
  keywords: ["scan", "sonar", "detect", "search", "tracking", "locate", "proximity", "scope"],
  slots: { primary: "scope + range ring", accent: "sweep + trail + echoes" },
  defaultVariant: "sweep",
  variants: {
    // rocks back, then sweeps a full circle with a glowing trail, and each echo flares up as the
    // beam passes over it
    sweep: {
      duration: 1250,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            sel("sweep"),
            { rotate: [0, -WIND, 360] },
            { duration: seconds, times: [0, WIND_AT, 1], ease: ["easeOut", "linear"] },
          ),
          animate(sel("trail"), { opacity: [0, 0, 1, 1, 0] }, { duration: seconds, times: [0, WIND_AT, 0.25, 0.85, 1] }),
          ...BLIPS.map(({ part, deg }) =>
            animate(
              sel(part),
              // the resting echo only flares; the others light up and fade
              { scale: [part === "blip-1" ? 1 : 0.3, 1.8, 1], ...(part !== "blip-1" && { opacity: [0, 1, 0] }) },
              {
                duration: seconds * 0.3,
                delay: seconds * (WIND_AT + (1 - WIND_AT) * ((deg - REST + WIND) / (360 + WIND))),
                ease: "easeOut",
              },
            ),
          ),
        ]),
    },
    // target acquired: the sweep snaps onto the resting echo and overshoots, the echo flares big, the
    // scope recoils, and the sweep swings back home
    lock: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            sel("sweep"),
            { rotate: [0, LOCK + 14, LOCK - 5, LOCK, LOCK, 0] },
            { duration: seconds, times: [0, 0.22, 0.32, 0.4, 0.75, 1], ease: [ease.in, "easeInOut", "easeOut", "linear", "easeInOut"] },
          ),
          animate(
            sel(BLIPS[0]!.part),
            { scale: [1, 1, 2.4, 1.5, 1, 1] },
            { duration: seconds, times: [0, 0.3, 0.42, 0.65, 0.85, 1], ease: "easeOut" },
          ),
          animate(
            sel("scope"),
            { scale: [1, 1, 0.92, 1.05, 1, 1] },
            { duration: seconds, times: [0, 0.32, 0.42, 0.55, 0.7, 1], ease: "easeOut" },
          ),
        ]),
    },
    // the dish tips back into the screen: the scope flattens to an ellipse in perspective while the
    // sweep spins twice round it, then it rights itself as every echo lights up
    tilt: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            sel("scope"),
            { scaleY: [1, 0.5, 0.5, 1.04, 1], skewX: [0, -14, -14, 4, 0] },
            { duration: seconds, times: [0, 0.2, 0.7, 0.85, 1], ease: ["easeInOut", "linear", ease.overshoot, "easeOut"] },
          ),
          animate(sel("sweep"), { rotate: [0, 720] }, { duration: seconds * 0.8, delay: seconds * 0.08, ease: "easeInOut" }),
          animate(sel("trail"), { opacity: [0, 1, 1, 0] }, { duration: seconds * 0.8, delay: seconds * 0.08 }),
          ...BLIPS.map(({ part }, i) =>
            animate(
              sel(part),
              { scale: [i === 0 ? 1 : 0.3, 1.8, 1], ...(i > 0 && { opacity: [0, 1, 0] }) },
              { duration: seconds * 0.25, delay: seconds * (0.65 + i * 0.05), ease: "easeOut" },
            ),
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="scope" style={pivot("50% 50%")}>
      {/* a radar scope is round: a true circle for its rim, and a range ring left open where the sweep rests */}
      <circle cx={C} cy={C} r="10" />
      <path d={`M${C + 4} ${C}A4 4 0 1 1 ${C} ${C - 4}`} />
      <g fill={slot.accent} stroke="none">
        {BLIPS.map(({ part, x, y, resting }) => (
          <rect key={part} data-part={part} x={x} y={y} width="2" height="2" style={resting ? pivot("50% 50%") : flash()} />
        ))}
      </g>
      {/* drawn straight up and turned to its resting bearing; the sweep turns about the centre, which is its
          box's bottom right, and reaches the rim */}
      <g transform={`rotate(${REST} ${C} ${C})`}>
        <g data-part="sweep" stroke={slot.accent} style={pivot("100% 100%")}>
          <path data-part="trail" d={TRAIL} fill={slot.accent} fillOpacity={0.3} stroke="none" style={flash()} />
          <path d={`M${C} ${C}V${C - 8}`} />
        </g>
      </g>
    </g>
  ),
})
