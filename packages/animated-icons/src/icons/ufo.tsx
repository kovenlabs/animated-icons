"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, flash, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    ufo: "abduct" | "hover" | "warp"
  }
}

const LIGHTS = [7, 11, 15]

/** 2 colors: saucer and cargo (primary), lights and beam (accent). */
export const Ufo = createAnimatedIcon({
  name: "ufo",
  category: "nature",
  keywords: ["alien", "flying saucer", "spaceship", "space", "abduction", "sci-fi", "uap", "extraterrestrial"],
  slots: { primary: "saucer + cargo", accent: "lights + beam" },
  defaultVariant: "abduct",
  variants: {
    // the beam opens and a crate floats up it, tumbling and shrinking until the ship swallows it with a gulp
    abduct: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ray]",
            { scaleY: [1, 0, 0, 1], opacity: [1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.12, 0.84, 1], ease: ["easeIn", "linear", "easeOut"] },
          ),
          animate(
            "[data-part=ray-left]",
            { x: [0, -1, -1, 0], scaleY: [1, 1.15, 1.15, 1] },
            { duration: seconds, times: [0, 0.16, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ray-right]",
            { x: [0, 1, 1, 0], scaleY: [1, 1.15, 1.15, 1] },
            { duration: seconds, times: [0, 0.16, 0.76, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=cargo]",
            { y: [2, 1, -3, -5], rotate: [0, 0, 90, 135], scale: [0.6, 1, 0.8, 0.2], opacity: [0, 1, 1, 0] },
            { duration: seconds * 0.6, delay: seconds * 0.14, times: [0, 0.2, 0.75, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=ship]",
            { y: [0, -1, -1, 0.5, 0], scaleX: [1, 1, 1, 1.05, 1], scaleY: [1, 1, 1, 0.9, 1] },
            { duration: seconds, times: [0, 0.18, 0.66, 0.78, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=light]",
            { scale: [1, 1.4, 0.7, 1.4, 0.7, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // it hovers unsteadily, wobbling like a plate on a stick, while its lights chase along the rim
    hover: {
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ufo]",
            { rotate: [0, -10, 9, -7, 4, 0], y: [0, -1, 0.5, -1, 0, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          ...LIGHTS.map((_, i) =>
            animate(
              `[data-part=light-${i}]`,
              { scale: [1, 1.7, 0.6, 1.7, 1] },
              { duration: seconds * 0.8, delay: seconds * 0.1 * i, ease: "easeInOut" },
            ),
          ),
          animate("[data-part=beam]", { scaleY: [1, 0.5, 1.1, 0.5, 1] }, { duration: seconds, ease: "easeInOut" }),
        ]),
    },
    // the beam cuts out, the ship leans back and warps away stretched thin, then snaps in from the other
    // side, skids to a stop and lights its beam again
    warp: {
      duration: 1300,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=beam]",
            { scaleY: [1, 0, 0, 1.15, 1], opacity: [1, 0, 0, 1, 1] },
            { duration: seconds, times: [0, 0.1, 0.8, 0.92, 1], ease: ["easeIn", "linear", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=ship]",
            {
              x: [0, -2, 32, -32, 1.5, 0],
              scaleX: [1, 0.92, 1.4, 1.4, 0.94, 1],
              scaleY: [1, 1.05, 0.6, 0.6, 1.05, 1],
              rotate: [0, -10, 0, 0, 10, 0],
            },
            {
              duration: seconds,
              times: [0, 0.2, 0.42, 0.421, 0.7, 0.86],
              ease: ["easeInOut", ease.in, "linear", ease.out, "easeInOut"],
            },
          ),
        ]),
    },
  },
  render: () => (
    <g data-part="ufo" style={pivot("50% 40%")}>
      {/* the rays fan out under the hull and grow from their top ends */}
      <g data-part="beam" stroke={slot.accent} style={pivot("50% 0%")}>
        <path data-part="ray-left" d="M8 19l-1 3" style={pivot("100% 0%")} />
        <path data-part="ray" d="M12 19v3" style={pivot("50% 0%")} />
        <path data-part="ray-right" d="M16 19l1 3" style={pivot("0% 0%")} />
      </g>
      <rect data-part="cargo" x="10" y="18.5" width="4" height="4" fill={slot.primary} stroke="none" style={flash()} />
      <g data-part="ship" style={pivot("50% 60%")}>
        {/* the dome is round glass: a true half-circle */}
        <path d="M7 9V8a5 5 0 0 1 10 0v1" />
        <path d="M2 12l4-3h12l4 3-4 4H6z" />
        <g fill={slot.accent} stroke="none">
          {LIGHTS.map((x, i) => (
            <g key={x} data-part="light" style={pivot("50% 50%")}>
              <rect data-part={`light-${i}`} x={x} y="11.5" width="2" height="2" style={pivot("50% 50%")} />
            </g>
          ))}
        </g>
      </g>
    </g>
  ),
})
