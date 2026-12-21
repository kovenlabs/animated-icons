"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    bot: "blink" | "beep" | "tilt"
  }
}

/** 2 colors: head (primary), eyes, antenna light and signal (accent). */
export const Bot = createAnimatedIcon({
  name: "bot",
  category: "communication",
  keywords: ["robot", "assistant", "ai", "chatbot", "automation", "agent", "helper"],
  slots: { primary: "head", accent: "eyes + antenna light + signal" },
  defaultVariant: "blink",
  variants: {
    // both eyes shut and open, twice, the head dipping a little with each blink
    blink: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=eye]",
            { scaleY: [1, 0, 1, 1, 0, 1] },
            { duration: seconds, times: [0, 0.15, 0.3, 0.55, 0.7, 0.85], ease: "easeInOut" },
          ),
          animate(
            "[data-part=bot]",
            { y: [0, 1, 0, 0, 1, 0] },
            { duration: seconds, times: [0, 0.15, 0.3, 0.55, 0.7, 0.85], ease: "easeInOut" },
          ),
        ]),
    },
    // the head ducks and springs up, its antenna light swells and sends a signal out to both sides, and the
    // eyes widen
    beep: {
      duration: 900,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=bot]",
            { scaleY: [1, 0.9, 1.03, 1, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.6, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=light]",
            { scale: [1, 0.8, 1.8, 1.5, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=eye]",
            { scale: [1, 1, 1.35, 1.35, 1] },
            { duration: seconds, times: [0, 0.2, 0.4, 0.7, 1], ease: "easeInOut" },
          ),
          ...[-1, 1].map((side) =>
            animate(
              side < 0 ? "[data-part=signal-left]" : "[data-part=signal-right]",
              { opacity: [0, 1, 1, 0], x: [-side * 1.5, 0, side, side * 2.5], scale: [0.5, 1, 1.1, 1.2] },
              { duration: seconds * 0.7, delay: seconds * 0.28, times: [0, 0.3, 0.6, 1], ease: "easeOut" },
            ),
          ),
        ]),
    },
    // tilts its head, curious, and straightens up
    tilt: {
      duration: 800,
      run: ({ animate, seconds }) =>
        animate(
          "[data-part=bot]",
          { rotate: [0, -12, -12, 4, 0] },
          { duration: seconds, times: [0, 0.3, 0.55, 0.8, 1], ease: "easeInOut" },
        ),
    },
  },
  render: () => (
    <>
      <g stroke={slot.accent}>
        <path data-part="signal-left" d="M7.5 1.5L6 3l1.5 1.5" style={flash()} />
        <path data-part="signal-right" d="M16.5 1.5L18 3l-1.5 1.5" style={flash()} />
      </g>
      <g data-part="bot" style={pivot("50% 100%")}>
        <rect x="4" y="8" width="16" height="12" />
        {/* the antenna stands on the head; the ears are stubs off its sides */}
        <path d="M12 8V5M2 14h2M20 14h2" />
        <g fill={slot.accent} stroke="none">
          <rect data-part="light" x="11" y="2" width="2" height="2" style={pivot("50% 50%")} />
          <rect data-part="eye" x="8" y="12" width="2" height="4" style={pivot("50% 50%")} />
          <rect data-part="eye" x="14" y="12" width="2" height="4" style={pivot("50% 50%")} />
        </g>
      </g>
    </>
  ),
})
