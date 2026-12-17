import gsap from "gsap";

export function gsapAnimations() {}

gsap.fromTo(
  "#oomie-saut",
  { x: 500 },
  {
    x: 0,
    ease: "bounce.out",
    duration: 2,
  },
);

gsap.fromTo(
  "#text-hero-index",
  { x: -500 },
  { x: 0, ease: "bounce.out", duration: 2 },
);
