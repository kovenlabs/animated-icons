"use client"

import { createAnimatedIcon } from "../lib/create-icon"
import { ease, pivot, slot } from "../lib/motion"
import { badgeGlyph } from "../lib/parts"

declare module "../lib/types" {
  interface IconVariants {
    "user-minus": "remove" | "propeller" | "recede"
  }
}

/** 2 colors: user (primary), minus (accent). */
export const UserMinus = createAnimatedIcon({
  name: "user-minus",
  family: "user",
  category: "users",
  keywords: ["remove user", "unfollow", "delete account", "kick", "unfriend", "leave team", "revoke member"],
  slots: { primary: "user", accent: "minus" },
  defaultVariant: "remove",
  variants: {
    // the minus is pressed like a button and the user drops out through the floor, then climbs back in
    remove: {
      duration: 1200,
      clip: true,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { scaleX: [1, 0.45, 1.25, 1], scaleY: [1, 1.3, 0.9, 1] },
            { duration: seconds * 0.45, times: [0, 0.4, 0.7, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=user]",
            { y: [0, 0, -1.5, 21, 21, 0], scaleY: [1, 1, 1.05, 1.1, 1, 1] },
            {
              duration: seconds,
              times: [0, 0.14, 0.28, 0.5, 0.58, 1],
              ease: ["linear", "easeOut", "easeIn", "linear", ease.out],
            },
          ),
        ]),
    },
    // the minus winds back and whirls a full turn like a propeller, and the head leans away from the draught
    propeller: {
      duration: 1000,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=minus]",
            { rotate: [0, -35, 375, 360] },
            { duration: seconds, times: [0, 0.2, 0.8, 1], ease: ["easeOut", ease.inOut, "easeOut"] },
          ),
          animate(
            "[data-part=head]",
            { rotate: [0, 6, -16, -14, 0] },
            { duration: seconds, times: [0, 0.2, 0.45, 0.7, 1], ease: "easeInOut" },
          ),
        ]),
    },
    // the user shrinks away into the distance, dimming, while the minus swells; then steps back up
    recede: {
      duration: 1100,
      run: ({ animate, seconds }) =>
        Promise.all([
          animate(
            "[data-part=user]",
            { scale: [1, 0.55, 0.55, 1.04, 1], opacity: [1, 0.3, 0.3, 1, 1] },
            { duration: seconds, times: [0, 0.35, 0.55, 0.85, 1], ease: "easeInOut" },
          ),
          animate(
            "[data-part=minus]",
            { scaleX: [1, 1.25, 1.25, 1] },
            { duration: seconds, times: [0, 0.35, 0.55, 0.9], ease: "easeInOut" },
          ),
        ]),
    },
  },
  render: () => (
    <>
      {/* user-plus's user, in the left 2..14 so the badge zone stays free */}
      <g data-part="user" style={pivot("50% 100%")}>
        <path data-part="head" d="M8 4l3 2v4l-3 2-3-2V6z" style={pivot("50% 100%")} />
        <path d="M2 21v-2l3-3h6l3 3v2" />
      </g>
      <path data-part="minus" d={badgeGlyph.minus()} stroke={slot.accent} style={pivot("50% 50%")} />
    </>
  ),
})
