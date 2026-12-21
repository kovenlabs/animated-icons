"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    vacuum: "suck" | "push" | "gulp"
  }
}

/** Specks of dust hanging just above the nozzle. */
const DUST = [
  { x: 2, y: 13 },
  { x: 5.5, y: 15 },
]

/** 2 colors: canister, hose and wand (primary), nozzle, wheel and dust (accent). */
export const Vacuum = createAnimatedIcon({
  name: "vacuum",
  category: "home",
  keywords: ["vacuum cleaner", "hoover", "cleaning", "housekeeping", "dust", "carpet", "chore", "appliance"],
  slots: { primary: "canister + hose", accent: "nozzle + wheel + dust" },
  defaultVariant: "suck",
  variants: {
    // the nozzle scrubs to and fro over the floor while specks of dust are whipped up into it
    suck: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=wand]", { rotate: [0, 9, -5, 9, -5, 0] }, { duration: seconds, ease: "easeInOut" }),
          ...DUST.map((_, i) =>
            animate(
              `[data-part=dust]:nth-of-type(${i + 1})`,
              { opacity: [0, 1, 1, 0, 0, 1, 1, 0], y: [-1, 0, 1, 4, -1, 0, 1, 4], scale: [0.4, 1, 1, 0.2, 0.4, 1, 1, 0.2] },
              {
                duration: seconds * 0.85,
                delay: seconds * 0.1 * i,
                times: [0, 0.12, 0.3, 0.48, 0.5, 0.62, 0.8, 1],
                ease: ["easeOut", "linear", "easeIn", snap, "easeOut", "linear", "easeIn"],
              },
            ),
          ),
          animate(
            "[data-part=body]",
            { scaleY: [1, 0.96, 1.03, 0.96, 1.03, 1], scaleX: [1, 1.03, 0.98, 1.03, 0.98, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // pushed right through the room: it scoots out leaning, and comes back in from the other side
    push: {
      clip: true,
      duration: 1300,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=vacuum]",
          { x: [0, 2, -26, 26, -1, 0], skewX: [0, -5, 10, 8, -6, 0] },
          {
            duration: seconds,
            times: [0, 0.15, 0.45, 0.451, 0.86, 1],
            ease: ["easeOut", ease.in, snap, "easeOut", "easeInOut"],
          },
        ),
    },
    // something big goes in: a lump travels up the wand and over the hose, and the canister bulges as it lands
    gulp: {
      clip: false,
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lump]",
            {
              opacity: [0, 1, 1, 1, 1, 1, 0],
              x: [-5.5, -4.6, -3.8, 0, 3.7, 5, 5],
              y: [14.5, 9, 4, 0, 3.5, 7, 9],
              scale: [0.5, 1, 1, 1.1, 1, 1, 0.6],
            },
            { duration: seconds * 0.62, delay: seconds * 0.08, times: [0, 0.18, 0.36, 0.55, 0.74, 0.9, 1], ease: "linear" },
          ),
          animate(
            "[data-part=body]",
            { scaleX: [1, 1, 1.14, 0.95, 1.03, 1], scaleY: [1, 1, 1.12, 0.93, 1.02, 1] },
            { duration: seconds, times: [0, 0.64, 0.74, 0.84, 0.92, 1], ease: "easeOut" },
          ),
          animate(
            "[data-part=nozzle]",
            { scaleY: [1, 0.7, 1.2, 1, 1], scaleX: [1, 1.12, 0.92, 1, 1] },
            { duration: seconds, times: [0, 0.08, 0.2, 0.32, 1], ease: "easeOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g fill={slot.accent} stroke="none">
        {DUST.map(({ x, y }) => (
          <rect key={x} data-part="dust" x={x} y={y} width="2" height="2" style={flash()} />
        ))}
      </g>
      <g data-part="vacuum" style={pivot("50% 100%")}>
        {/* the hose loops over in a true arc from the canister to the wand, which leans down to the nozzle */}
        <g data-part="wand" style={pivot("60% 10%")}>
          <path d="M17 12V7A4.5 4.5 0 0 0 8 7L6 18" />
          <path data-part="nozzle" d="M3 18h6v3.5H3Z" stroke={slot.accent} style={pivot("50% 100%")} />
        </g>
        <g data-part="body" style={pivot("50% 100%")}>
          <path d="M14.5 12H20l2 3v6.5h-9.5V15Z" />
          <circle cx="17.25" cy="17.5" r="1.5" fill={slot.accent} stroke="none" />
        </g>
      </g>
      <circle data-part="lump" cx="12" cy="3" r="2.25" fill={slot.accent} stroke="none" style={flash()} />
    </>
  ),
})
