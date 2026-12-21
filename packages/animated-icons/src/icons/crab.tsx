"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    crab: "scuttle" | "snap" | "hide"
  }
}

/**
 * Each claw is an arm carrying two solid jaws that meet at the wrist, (5, 11) and (19, 11). A big outer jaw
 * and a small inner thumb: they open by turning apart about the wrist.
 */
const CLAWS = [
  {
    side: "left",
    arm: "M6.5 13.5 5 9.5",
    jaw: "M5 11 1 8V4l3.5-3L5 6z",
    thumb: "M5 11V6l3-2.5 1 4z",
    armOrigin: "100% 100%",
    jawOrigin: "100% 100%",
    thumbOrigin: "0% 100%",
  },
  {
    side: "right",
    arm: "M17.5 13.5l1.5-4",
    jaw: "M19 11l4-3V4l-3.5-3L19 6z",
    thumb: "M19 11V6l-3-2.5-1 4z",
    armOrigin: "0% 100%",
    jawOrigin: "0% 100%",
    thumbOrigin: "100% 100%",
  },
] as const

const LEGS = [
  { part: "leg-a", d: "M5 17l-3 2", origin: "100% 0%" },
  { part: "leg-b", d: "M7 20l-2 2", origin: "100% 0%" },
  { part: "leg-b", d: "M19 17l3 2", origin: "0% 0%" },
  { part: "leg-a", d: "M17 20l2 2", origin: "0% 0%" },
] as const

/** 2 colors: body, eyes and legs (primary), claws (accent). */
export const Crab = createAnimatedIcon({
  name: "crab",
  category: "animals",
  keywords: ["claw", "beach", "seafood", "crustacean", "shellfish", "cancer", "rust", "ferris"],
  slots: { primary: "body + eyes + legs", accent: "claws" },
  defaultVariant: "scuttle",
  variants: {
    // it draws itself in and side-steps left, stops and snaps, side-steps right, snaps again, and shuffles back, its legs
    // scrabbling only while it moves
    scuttle: {
      duration: 1400,
      run: ({ animate, seconds }) => {
        const snaps = { duration: seconds, times: [0, 0.22, 0.28, 0.34, 0.62, 0.68, 0.74, 1], ease: "easeInOut" as const }
        const steps = {
          duration: seconds,
          times: [0, 0.05, 0.11, 0.17, 0.23, 0.36, 0.42, 0.48, 0.54, 0.6, 0.76, 0.84, 0.92, 1],
          ease: "easeInOut" as const,
        }
        return Promise.all([
          animate(
            "[data-part=crab]",
            { x: [0, -1.75, -1.75, 1.75, 1.75, 0], rotate: [0, -4, 0, 4, 0, 0], scale: [1, 0.85, 0.85, 0.85, 0.85, 1] },
            { duration: seconds, times: [0, 0.22, 0.36, 0.6, 0.76, 1], ease: "easeInOut" },
          ),
          animate("[data-part=leg-a]", { rotate: [0, 22, -22, 22, 0, 0, -22, 22, -22, 0, 0, 22, -22, 0] }, steps),
          animate("[data-part=leg-b]", { rotate: [0, -22, 22, -22, 0, 0, 22, -22, 22, 0, 0, -22, 22, 0] }, steps),
          animate("[data-part=jaw-left]", { rotate: [0, -16, 4, 0, -16, 4, 0, 0] }, snaps),
          animate("[data-part=thumb-left]", { rotate: [0, 20, 0, 0, 20, 0, 0, 0] }, snaps),
          animate("[data-part=jaw-right]", { rotate: [0, 16, -4, 0, 16, -4, 0, 0] }, snaps),
          animate("[data-part=thumb-right]", { rotate: [0, -20, 0, 0, -20, 0, 0, 0] }, snaps),
        ])
      },
    },
    // it squares up and boxes: one claw thrusts up and snaps, then the other, then both together
    snap: {
      duration: 1300,
      run: ({ animate, seconds }) => {
        const left = { duration: seconds, times: [0, 0.12, 0.2, 0.34, 0.62, 0.72, 0.8, 1], ease: "easeInOut" as const }
        const right = { duration: seconds, times: [0, 0.3, 0.42, 0.5, 0.62, 0.72, 0.8, 1], ease: "easeInOut" as const }
        return Promise.all([
          animate("[data-part=claw-left]", { y: [0, -1, 1, 0, 0, -1, 1, 0], rotate: [0, 8, 14, 0, 0, 8, 14, 0] }, left),
          animate("[data-part=jaw-left]", { rotate: [0, -30, 4, 0, 0, -30, 4, 0] }, left),
          animate("[data-part=thumb-left]", { rotate: [0, 22, 0, 0, 0, 22, 0, 0] }, left),
          animate("[data-part=claw-right]", { y: [0, 0, -1, 1, 0, -1, 1, 0], rotate: [0, 0, -8, -14, 0, -8, -14, 0] }, right),
          animate("[data-part=jaw-right]", { rotate: [0, 0, 30, -4, 0, 30, -4, 0] }, right),
          animate("[data-part=thumb-right]", { rotate: [0, 0, -22, 0, 0, -22, 0, 0] }, right),
          animate(
            "[data-part=body]",
            { rotate: [0, -4, 0, 4, 0, 0, 0], y: [0, 0, 0, 0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.16, 0.3, 0.46, 0.62, 0.74, 1], ease: "easeInOut" },
          ),
        ])
      },
    },
    // spooked, it whips its eyes in, tucks its claws down and flattens into the sand; one peek of the
    // eyes, then it springs back up
    hide: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=eyes]",
            { scaleY: [1, 0.05, 0.05, 1, 1, 0.05, 0.05, 1.3, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.32, 0.4, 0.5, 0.56, 0.68, 0.84, 1],
              ease: [ease.in, "linear", "easeOut", "linear", ease.in, "linear", ease.out, "easeInOut"],
            },
          ),
          animate(
            "[data-part=crab]",
            { scaleY: [1, 0.66, 0.66, 1.08, 1], scaleX: [1, 0.98, 0.98, 1, 1] },
            { duration: seconds, times: [0, 0.16, 0.68, 0.82, 1], ease: [ease.out, "linear", ease.out, "easeInOut"] },
          ),
          animate(
            "[data-part=claw-left]",
            { rotate: [0, 12, 12, -4, 0] },
            { duration: seconds, times: [0, 0.16, 0.68, 0.84, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=claw-right]",
            { rotate: [0, -12, -12, 4, 0] },
            { duration: seconds, times: [0, 0.16, 0.68, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="crab" style={pivot("50% 100%")}>
      {LEGS.map(({ part, d, origin }) => (
        <path key={d} data-part={part} d={d} style={pivot(origin)} />
      ))}
      {CLAWS.map(({ side, arm, jaw, thumb, armOrigin, jawOrigin, thumbOrigin }) => (
        // the claw turns about the shoulder, the arm's lower end
        <g key={side} data-part={`claw-${side}`} style={pivot(side === "left" ? "69% 100%" : "31% 100%")}>
          <path d={arm} style={pivot(armOrigin)} />
          <g fill={slot.accent} stroke="none">
            <path data-part={`jaw-${side}`} d={jaw} style={pivot(jawOrigin)} />
            <path data-part={`thumb-${side}`} d={thumb} style={pivot(thumbOrigin)} />
          </g>
        </g>
      ))}
      <g data-part="body" style={pivot("50% 100%")}>
        <path data-part="eyes" d="M10 12V9M14 12V9" style={pivot("50% 100%")} />
        <path d="M5 15l3-3h8l3 3v2l-3 3H8l-3-3z" />
      </g>
    </g>
  ),
})
