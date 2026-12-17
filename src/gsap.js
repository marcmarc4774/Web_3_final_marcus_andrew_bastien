import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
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

gsap.fromTo(
  "#lancement",
  {
    autoAlpha: 0,
    scale: 0,
  },
  {
    autoAlpha: 1,
    duration: 1,
    rotate: 360,
    scale: 1,
    scrollTrigger: {
      trigger: "#lancement",
      start: "top 90%",
      markers: true,
      toggleActions: "play none play reverse",
    },
  },
);
