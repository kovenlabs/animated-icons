"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    watermelon: "bite" | "rock" | "spit"
  }
}

/** Seeds are holes in the flesh, so they still show when both colors are the same. */
const SEEDS = [
  { x: 7.5, y: 8 },
  { x: 11, y: 10 },
  { x: 14.5, y: 8 },
]

/** Three bites along the flesh's cut edge, each a round mouthful. */
const BITES = [
  { cx: 16.5, cy: 6.5, r: 3.5 },
  { cx: 12, cy: 7, r: 3.5 },
  { cx: 7.5, cy: 6.5, r: 3.5 },
]
const BITE_AT = [0.12, 0.28, 0.44]

/** Where each seed flies when it is spat out. */
const SPIT = [
  { x: [0, -3, -7], y: [0, -7, -9] },
  { x: [0, 0.5, 1], y: [0, -8, -13] },
  { x: [0, 4, 8], y: [0, -6, -7] },
]

/** 2 colors: rind (primary), flesh (accent). */
function Drawing() {
  const mask = `watermelon-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <g data-part="slice" style={pivot("50% 50%")}>
        <g transform="translate(1.2 1) rotate(-20 12 12)">
          <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
            <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
            <g fill="#000" stroke="none">
              {SEEDS.map(({ x, y }) => (
                <rect key={x} data-part="seed" x={x} y={y} width="2" height="2" style={pivot("50% 50%")} />
              ))}
              {BITES.map((bite, i) => (
                <circle key={bite.cx} data-part={`bite-${i}`} {...bite} style={flash()} />
              ))}
            </g>
          </mask>
          {/* the rind is a true arc; the flesh is a half disc 2 clear of it */}
          <path d="M2 7.5a10 10 0 0 0 20 0" />
          <g mask={`url(#${mask})`}>
            <path data-part="flesh" d="M5 6.5h14v1a7 7 0 0 1-14 0Z" fill={slot.accent} stroke="none" />
          </g>
        </g>
      </g>
      <g fill={slot.accent} stroke="none">
        {SPIT.map((_, i) => (
          <rect key={i} data-part="spat" x={9 + i * 3} y={10 - i} width="2" height="2" style={flash()} />
        ))}
      </g>
    </>,
  )
}

export const Watermelon = createAnimatedIcon({
  name: "watermelon",
  category: "food",
  keywords: ["fruit", "melon", "slice", "summer", "picnic", "juicy", "fresh", "food"],
  slots: { primary: "rind", accent: "flesh" },
  defaultVariant: "bite",
  variants: {
    // chomp, chomp, chomp: three bites go out of the flesh, each with a jolt, then the slice turns edge-on and
    // comes round whole again
    bite: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          ...BITE_AT.map((at, i) =>
            animate(
              `[data-part=bite-${i}]`,
              { opacity: [0, 0, 1, 1, 0, 0] },
              { duration: seconds, times: [0, at, at + 0.001, 0.779, 0.78, 1], ease: ["linear", snap, "linear", snap, "linear"] },
            ),
          ),
          animate(
            "[data-part=slice]",
            { rotate: [0, 5, -4, 0, 5, -4, 0, 5, -4, 0, 0], y: [0, -1.2, 1, 0, -1.2, 1, 0, -1.2, 1, 0, 0] },
            { duration: seconds, times: [0, 0.07, 0.13, 0.18, 0.23, 0.29, 0.34, 0.39, 0.45, 0.52, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=slice]",
            { scaleX: [1, 1, 0.04, 1.08, 1] },
            { duration: seconds, times: [0, 0.66, 0.78, 0.92, 1], ease: ["linear", "easeIn", "easeOut", "easeInOut"] },
          ),
        ]),
    },
    // set down on its rind it rocks like a cradle, first level, then up on one horn, and settles leaning
    rock: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=slice]",
          { rotate: [0, 32, -14, 22, -5, 7, 0], x: [0, -0.6, 0.8, -0.4, 0.3, 0, 0] },
          { duration: seconds, times: [0, 0.22, 0.42, 0.6, 0.76, 0.88, 1], ease: "easeInOut" },
        ),
    },
    // squeezed between two fingers until the seeds shoot out over the top; new ones pop up in the flesh
    spit: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slice]",
            { scaleX: [1, 0.84, 1.08, 0.98, 1], scaleY: [1, 1.08, 0.92, 1.02, 1] },
            { duration: seconds, times: [0, 0.22, 0.34, 0.5, 0.7], ease: ["easeInOut", ease.out, "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=seed]",
            { scale: [1, 1, 0, 0, 1.5, 1] },
            { duration: seconds, times: [0, 0.2, 0.26, 0.68, 0.85, 1], ease: ["linear", "easeIn", "linear", "easeOut", "easeInOut"] },
          ),
          ...SPIT.map((to, i) =>
            animate(
              `[data-part=spat]:nth-of-type(${i + 1})`,
              { ...to, opacity: [0, 1, 0], scale: [1, 1.3, 1], rotate: [0, 120, 240] },
              { duration: seconds * 0.45, delay: seconds * (0.22 + i * 0.04), ease: "easeOut" },
            ),
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
