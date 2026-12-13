import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
  gsap.ticker.lagSmoothing(500, 33);

  const w = window as unknown as { __failsafe?: number };
  if (w.__failsafe) {
    clearTimeout(w.__failsafe);
    delete w.__failsafe;
  }
  document.documentElement.classList.remove("js-pending");
}
