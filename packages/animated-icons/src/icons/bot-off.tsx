"use client"

import { useId } from "react"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot, snap } from "../lib/motion"
import { SLASH } from "../lib/parts"
import { useShapedDrawing } from "../lib/shape"

declare module "../lib/types" {
  interface IconVariants {
    "bot-off": "shutdown" | "glitch" | "wipe"
  }
}

/**
 * The `bot`, cut 2px clear of the slash: a 6px band along the slash masks it out. The band is a `slash`
 * part too, so it draws on, turns and fades with the slash. The slash takes the right eye; the left one
 * is half shut, so what is left of it clears the band.
 */
function Drawing() {
  const mask = `bot-off-${useId().replace(/[^\w-]/g, "")}`
  // drawn in its own component (for the mask id), so it shapes its corners from context
  return useShapedDrawing(
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
        <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
        <path data-part="slash" d={SLASH} stroke="#000" strokeWidth={6} style={pivot("50% 50%")} />
      </mask>
      <g mask={`url(#${mask})`}>
        <g data-part="bot" style={pivot("50% 100%")}>
          <rect x="4" y="8" width="16" height="12" />
          {/* the antenna stands on the head; the ears are stubs off its sides */}
          <path d="M12 8V5M2 14h2M20 14h2" />
          <g fill={slot.primary} stroke="none">
            <rect data-part="light" x="11" y="2" width="2" height="2" style={pivot("50% 100%")} />
            <rect data-part="eye" x="8" y="14" width="2" height="2" style={pivot("50% 100%")} />
          </g>
        </g>
      </g>
      <path data-part="slash" d={SLASH} stroke={slot.accent} style={pivot("50% 50%")} />
    </>,
  )
}

/** 2 colors: bot (primary), slash (accent). */
export const BotOff = createAnimatedIcon({
  name: "bot-off",
  family: "bot",
  category: "communication",
  keywords: ["no bots", "ai off", "disable assistant", "robot disabled", "block bots", "no automation", "human only"],
  slots: { primary: "bot", accent: "slash" },
  defaultVariant: "shutdown",
  variants: {
    // the slash lifts and strikes across again; the bot powers down under it, slumping onto its base as
    // its eye and antenna light go out, and creaks back up
    shutdown: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.2, 0.22, 1], ease: "linear" },
          ),
          animate(
            "[data-part=slash]",
            { pathLength: [1, 1, 0, 1, 1] },
            { duration: seconds, times: [0, 0.14, 0.18, 0.45, 1], ease: ["linear", "linear", ease.in, "linear"] },
          ),
          animate(
            "[data-part=bot]",
            { scaleY: [1, 1, 0.72, 0.76, 1], scaleX: [1, 1, 1.04, 1.03, 1] },
            { duration: seconds, times: [0, 0.4, 0.55, 0.72, 1], ease: ["linear", "easeOut", "easeInOut", "easeInOut"] },
          ),
          animate(
            "[data-part=eye]",
            { scaleY: [1, 1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.4, 0.5, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=light]",
            { scale: [1, 1.6, 0, 0, 1] },
            { duration: seconds, times: [0, 0.35, 0.5, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // it tries to boot anyway: the picture tears from side to side, the eye and light stutter, and it
    // drops dead again
    glitch: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bot]",
            { x: [0, -0.8, 0.8, 0, 0, 0.8, -0.6, 0], skewX: [0, 8, -8, 0, 0, -8, 6, 0], scaleY: [1, 1.05, 0.94, 1, 1, 0.9, 1.04, 1] },
            { duration: seconds, times: [0, 0.1, 0.22, 0.32, 0.48, 0.6, 0.74, 0.9], ease: "easeInOut" },
          ),
          animate(
            "[data-part=eye]",
            { opacity: [1, 0, 1, 0, 1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.1, 0.2, 0.32, 0.45, 0.6, 0.8, 1], ease: "linear" },
          ),
          animate(
            "[data-part=light]",
            { scale: [1, 1.8, 1, 1.8, 0.6, 1] },
            { duration: seconds, times: [0, 0.15, 0.32, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the slash swings half a turn like a wiper, rubbing the bot out as it passes, and snaps back unseen;
    // the bot ducks out of its way
    wipe: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=slash]",
            { rotate: [0, -14, 180, 180, 0] },
            { duration: seconds, times: [0, 0.18, 0.75, 0.999, 1], ease: ["easeOut", ease.inOut, "linear", snap] },
          ),
          animate(
            "[data-part=slash]",
            { scale: [1, 0.84, 0.84, 1.04, 1] },
            { duration: seconds, times: [0, 0.18, 0.6, 0.8, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bot]",
            { scaleY: [1, 1, 0.84, 1.03, 1] },
            { duration: seconds, times: [0, 0.25, 0.5, 0.82, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => <Drawing />,
})
