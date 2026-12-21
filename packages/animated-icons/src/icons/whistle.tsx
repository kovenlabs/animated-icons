"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    whistle: "blow" | "tweet" | "swing"
  }
}

/** 2 colors: whistle (primary), pea and blast lines (accent). */
export const Whistle = createAnimatedIcon({
  name: "whistle",
  category: "sports",
  keywords: ["referee", "coach", "foul", "blow", "alert", "sport", "training", "umpire"],
  slots: { primary: "whistle", accent: "pea + blast lines" },
  defaultVariant: "blow",
  variants: {
    // one long blast: the whistle trembles, the pea whirls round the chamber and the sound shoots out of the top
    blow: {
      duration: 1200,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=whistle]",
            { rotate: [0, 6, 1, 6, 1, 6, 1, 0], scaleX: [1, 0.94, 1.02, 0.94, 1.02, 0.94, 1.02, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate(
            "[data-part=pea]",
            { x: [0, 1.6, 0, -1.6, 0, 1.6, 0, -1.6, 0, 0], y: [0, 0, 1.6, 0, -1.6, 0, 1.6, 0, -1.6, 0] },
            { duration: seconds, ease: "linear" },
          ),
          animate(
            "[data-part=ray]",
            { scale: [1, 0, 1.25, 0.8, 1.25, 0.8, 1.2, 1], opacity: [1, 0, 1, 1, 1, 1, 1, 1] },
            { duration: seconds, times: [0, 0.12, 0.28, 0.42, 0.56, 0.7, 0.84, 1], ease: "easeOut" },
          ),
        ]),
    },
    // two sharp tweets: it puffs up short and fat on each, and the lines snap out with it
    tweet: {
      duration: 1000,
      run: ({ animate, seconds }) => {
        const beats = { duration: seconds, times: [0, 0.12, 0.28, 0.5, 0.62, 0.78, 1] }
        return Promise.all([
          animate(
            "[data-part=whistle]",
            { scaleX: [1, 0.86, 1.04, 1, 0.86, 1.04, 1], scaleY: [1, 1.08, 0.9, 1, 1.08, 0.9, 1] },
            { ...beats, ease: "easeOut" },
          ),
          animate("[data-part=pea]", { y: [0, -2, 1, 0, -2, 1, 0] }, { ...beats, ease: "easeOut" }),
          animate(
            "[data-part=ray]",
            { scaleY: [1, 0.3, 1.4, 1, 0.3, 1.4, 1], y: [0, 1, -0.5, 0, 1, -0.5, 0] },
            { ...beats, ease: "easeOut" },
          ),
        ])
      },
    },
    // hung by its mouthpiece it swings like a pendulum, the pea sliding against each swing; the lines hush meanwhile
    swing: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=whistle]",
            { rotate: [0, 18, -6, 11, -3, 0] },
            { duration: seconds, ease: "easeInOut" },
          ),
          animate("[data-part=pea]", { x: [0, -1.8, 1.8, -1.4, 0.6, 0] }, { duration: seconds, ease: "easeInOut" }),
          animate(
            "[data-part=ray]",
            { scale: [1, 0, 0, 1], opacity: [1, 0, 0, 1] },
            { duration: seconds, times: [0, 0.1, 0.78, 1], ease: ["easeOut", "linear", ease.overshoot] },
          ),
        ]),
    },
  },
  render: () => (
    <>
      <g stroke={slot.accent}>
        <path data-part="ray" d="M5.5 5.5 4 3" style={pivot("100% 100%")} />
        <path data-part="ray" d="M11 5V2" style={pivot("50% 100%")} />
        <path data-part="ray" d="M16.5 5.5 18 3" style={pivot("0% 100%")} />
      </g>
      <g data-part="whistle" style={pivot("100% 20%")}>
        {/* a round chamber, a true arc, running straight out into the mouthpiece */}
        <path d="M8 9h14v4.5h-8.02A6 6 0 1 1 8 9Z" />
        <circle data-part="pea" cx="8" cy="15" r="1.75" fill={slot.accent} stroke="none" style={pivot("50% 50%")} />
      </g>
    </>
  ),
})
