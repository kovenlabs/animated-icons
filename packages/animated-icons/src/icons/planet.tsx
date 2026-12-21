"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    planet: "wobble" | "moon" | "zoom"
  }
}

/**
 * The ring is a true ellipse (10.5 × 2.5, tilted 20°) round a planet of radius 6.5. Its front sweeps from tip
 * to tip across the planet; its back runs in from each tip and stops where it goes behind.
 */
const TILT = -20
const RX = 10.5
const RY = 2.5
const BACK_X = 6.18

/** A point given along and across the ring's axis, on the grid. */
const at = (along: number, across: number) => {
  const a = (TILT * Math.PI) / 180
  const x = 12 + along * Math.cos(a) - across * Math.sin(a)
  const y = 12 + along * Math.sin(a) + across * Math.cos(a)
  return [Number(x.toFixed(2)), Number(y.toFixed(2))] as const
}
const point = (along: number, across: number) => at(along, across).join(" ")
const arc = (to: string) => `A${RX} ${RY} ${TILT} 0 0 ${to}`

const BACK_Y = RY * Math.sqrt(1 - (BACK_X / RX) ** 2)
const FRONT = `M${point(-RX, 0)}${arc(point(RX, 0))}`
const RING = `M${point(-BACK_X, -BACK_Y)}${arc(point(-RX, 0))}${arc(point(RX, 0))}${arc(point(BACK_X, -BACK_Y))}`

/** The moon's lap round the ring, starting behind the planet and coming round the front. */
const LAP = Array.from({ length: 25 }, (_, i) => {
  const angle = -Math.PI / 2 - (i / 24) * 2 * Math.PI
  return { along: RX * Math.cos(angle), across: 5 * Math.sin(angle) }
})
const MOON = LAP.map(({ along, across }) => at(along, across))

/** The planet is cut 2px clear of the ring's front. The cut is a `ring` part too, so it follows the ring. */
function Drawing() {
  const mask = `planet-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <g data-part="ring" style={pivot("50% 50%")}>
          <path d={FRONT} stroke="#000" strokeWidth={6} />
          {/* gives the cut the ring's own box, so both turn about the same point */}
          <path d={RING} stroke="none" />
        </g>
      </mask>
      {/* the moon clears its own path too, 2px all round, as it passes in front */}
      <mask id={`${mask}-moon`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <circle data-part="moon" cx="12" cy="12" r="4" fill="#000" stroke="none" style={flash()} />
      </mask>
      <g mask={`url(#${mask}-moon)`}>
        <g data-part="planet" style={pivot("50% 50%")}>
          <g mask={`url(#${mask})`}>
            <circle cx="12" cy="12" r="6.5" />
          </g>
          <g data-part="ring" style={pivot("50% 50%")}>
            <path d={RING} stroke={slot.accent} />
          </g>
        </g>
      </g>
      <circle data-part="moon" cx="12" cy="12" r="2" fill={slot.accent} stroke="none" style={flash()} />
    </>,
  )
}

/** 2 colors: planet (primary), ring and moon (accent). */
export const Planet = createAnimatedIcon({
  name: "planet",
  category: "nature",
  keywords: ["saturn", "space", "ring", "astronomy", "universe", "galaxy", "world", "cosmos"],
  slots: { primary: "planet", accent: "ring + moon" },
  defaultVariant: "wobble",
  variants: {
    // the ring rocks round the planet like a spinning coin settling, tipping steeply one way, then the
    // other, less each time
    wobble: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ring]",
            { rotate: [0, 40, -18, 24, -8, 0] },
            { duration: seconds, times: [0, 0.2, 0.44, 0.66, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // a moon comes out from behind the planet, swells as it crosses in front, and shrinks away behind it again
    moon: {
      duration: 1400,
      clip: false,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=moon]",
            {
              x: MOON.map(([x]) => x - 12),
              y: MOON.map(([, y]) => y - 12),
              scale: LAP.map(({ across }) => 1 + (across / 5) * 0.3),
            },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=moon]",
            { opacity: [0, 0, 1, 1, 0, 0] },
            { duration: seconds, times: [0, 0.13, 0.17, 0.83, 0.87, 1], ease: "linear" },
          ),
          animate("[data-part=planet]", { rotate: [0, -7, 7, 0] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // it recedes to a speck, turning as it goes, then rushes back at you and overshoots before it settles
    zoom: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=planet]",
          { scale: [1, 0.08, 1.12, 1], rotate: [0, 180, 360, 360] },
          { duration: seconds, times: [0, 0.4, 0.8, 1], ease: [ease.inOut, ease.out, "easeInOut"] },
        ),
    },
  },
  render: () => <Drawing />,
})
