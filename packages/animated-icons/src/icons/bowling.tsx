"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { pivot, slot, snap } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    bowling: "strike" | "wobble" | "twirl"
  }
}

/** 2 colors: pin (primary), ball and the pin's neck stripe (accent). */
export const Bowling = createAnimatedIcon({
  name: "bowling",
  category: "sports",
  keywords: ["bowling pin", "bowling ball", "strike", "alley", "tenpin", "spare", "lane", "game"],
  slots: { primary: "pin", accent: "ball + stripe" },
  defaultVariant: "strike",
  variants: {
    // the ball backs up, charges down the lane and sends the pin tumbling; both are set back in place
    strike: {
      clip: true,
      duration: 1400,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            { x: [0, -3, 3.5, 24, -14, 0] },
            { duration: seconds, times: [0, 0.16, 0.28, 0.44, 0.441, 1], ease: ["easeOut", "easeIn", "linear", snap, "easeOut"] },
          ),
          animate(
            "[data-part=roll]",
            { rotate: [0, -60, 360, 360, 720] },
            { duration: seconds, times: [0, 0.16, 0.44, 0.441, 1], ease: ["easeOut", "easeIn", "linear", "easeOut"] },
          ),
          animate(
            "[data-part=pin]",
            {
              x: [0, 0, 18, 0, 0, 0],
              y: [0, 0, -12, -26, 0, 0],
              rotate: [0, 0, 200, 0, 0, 0],
              scaleY: [1, 1, 1, 1, 0.9, 1],
            },
            { duration: seconds, times: [0, 0.26, 0.42, 0.421, 0.72, 1], ease: ["linear", "easeOut", snap, "linear", "easeOut"] },
          ),
        ]),
    },
    // a graze: the ball kisses the pin and rebounds; the pin teeters, nearly goes, and stands
    wobble: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=ball]",
            { x: [0, -1.5, 1.4, -1, 0] },
            { duration: seconds * 0.7, times: [0, 0.2, 0.35, 0.65, 1], ease: ["easeOut", "easeIn", "easeOut", "easeInOut"] },
          ),
          animate(
            "[data-part=roll]",
            { rotate: [0, -30, 30, -20, 0] },
            { duration: seconds * 0.7, times: [0, 0.2, 0.35, 0.65, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=pin]",
            { rotate: [0, 0, 10, -8, 7, -4, 0] },
            { duration: seconds, times: [0, 0.23, 0.42, 0.58, 0.72, 0.86, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // juggled: the pin is tossed up and flips end over end while the ball hops, and both land with a squash
    twirl: {
      clip: true,
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=pin]",
            { y: [0, 0, -9, 0, 0], scaleY: [1, 0.86, 1, 0.86, 1] },
            { duration: seconds, times: [0, 0.15, 0.45, 0.76, 1], ease: ["easeOut", "easeOut", "easeIn", "easeOut"] },
          ),
          animate(
            "[data-part=flip]",
            { rotate: [0, 0, 180, 360, 360], scale: [1, 1, 0.75, 1, 1] },
            { duration: seconds, times: [0, 0.15, 0.45, 0.76, 1], ease: ["linear", "easeIn", "easeOut", "linear"] },
          ),
          animate(
            "[data-part=ball]",
            { y: [0, 0, -5, 0, 0], scaleY: [1, 1, 1.05, 0.84, 1], scaleX: [1, 1, 0.97, 1.1, 1] },
            { duration: seconds, times: [0, 0.3, 0.55, 0.8, 1], ease: ["linear", "easeOut", "easeIn", "easeOut"] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* a tall pin: a small head, a pinched neck, a full belly tapering to the foot */}
      <g data-part="pin" style={pivot("50% 100%")}>
        <g data-part="flip" style={pivot("50% 50%")}>
          <path d="M16.5 8.5h3" stroke={slot.accent} />
          <path d="M16.5 2.5h3l1 2.5-1 3.5 2 6L20 21h-4l-1.5-6.5 2-6-1-3.5Z" />
        </g>
      </g>
      <g data-part="ball" style={pivot("50% 100%")}>
        <g data-part="roll" stroke={slot.accent} style={pivot("50% 50%")}>
          {/* a ball is round, so it gets a true circle, with two finger holes */}
          <circle cx="6.5" cy="16.5" r="4.5" />
          <g fill={slot.accent} stroke="none">
            <circle cx="5.2" cy="15" r="1" />
            <circle cx="8" cy="15.6" r="1" />
          </g>
        </g>
      </g>
    </>
  ),
})
