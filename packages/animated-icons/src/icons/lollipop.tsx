"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"

declare module "../lib/types" {
  interface IconVariants {
    lollipop: "spin" | "twirl" | "wobble"
  }
}

/** 2 colors: candy and stick (primary), swirl (accent). */
export const Lollipop = createAnimatedIcon({
  name: "lollipop",
  category: "food",
  keywords: ["candy", "sweet", "sugar", "dessert", "treat", "confectionery", "kids"],
  slots: { primary: "candy + stick", accent: "swirl" },
  defaultVariant: "spin",
  variants: {
    // the swirl winds up and spins two hypnotic turns while the candy breathes in and out on its stick
    spin: {
      duration: 1300,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate("[data-part=swirl]", { rotate: [0, 720] }, { duration: seconds, ease: ease.inOut }),
          animate(
            "[data-part=head]",
            { scaleX: [1, 1.06, 0.97, 1.06, 1], scaleY: [1, 1.06, 0.97, 1.06, 1] },
            { duration: seconds, ease: "easeInOut" },
          ),
        ]),
    },
    // twirled between the fingers: the whole lollipop spins on its stick twice like a coin, narrowing to
    // an edge and showing its mirrored back, then settles
    twirl: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=lollipop]",
            { scaleX: [1, 0, -1, 0, 1, 0, -1, 0, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.1, 0.2, 0.3, 0.4, 0.52, 0.64, 0.76, 0.88, 1],
              ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn", ease.overshoot, "linear"],
            },
          ),
          animate(
            "[data-part=lollipop]",
            { rotate: [0, -8, 6, 0] },
            { duration: seconds, times: [0, 0.4, 0.88, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // flicked: the candy wobbles on its stick like a bobble-head, squashing as it swings, and the swirl
    // lags round behind it
    wobble: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=head]",
            {
              rotate: [0, -12, 10, -6, 2, 0],
              scaleX: [1, 1.08, 0.94, 1.03, 1, 1],
              scaleY: [1, 0.92, 1.06, 0.98, 1, 1],
            },
            { duration: seconds, times: [0, 0.18, 0.4, 0.62, 0.82, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=swirl]",
            { rotate: [0, 30, -22, 12, -4, 0] },
            { duration: seconds, delay: seconds * 0.06, times: [0, 0.2, 0.42, 0.64, 0.84, 1], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    // held upright, so it never reads as a magnifying glass; it twirls about its stick
    <g data-part="lollipop" style={pivot("50% 100%")}>
      <path d="M12 17v5" />
      {/* the candy sits on top of its stick */}
      <g data-part="head" style={pivot("50% 100%")}>
        <circle cx="12" cy="9.5" r="7.5" />
        {/* two half-turns of a spiral (box 8.5..15.5 × 7.75..13) round the candy's centre at 50% 33.33% */}
        <g transform="rotate(-90 12 9.5)">
          <path
            data-part="swirl"
            d="M12 9.5a1.75 1.75 0 0 1 3.5 0 3.5 3.5 0 0 1-7 0"
            stroke={slot.accent}
            style={pivot("50% 33.333%")}
          />
        </g>
      </g>
    </g>
  ),
})
