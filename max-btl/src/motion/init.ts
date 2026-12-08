import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Call ONCE in main.tsx, before createRoot(...).render(...). */
export function initMotion() {
  const root = document.documentElement;
  window.clearTimeout((window as unknown as { __failsafe?: number }).__failsafe);
  root.classList.remove("js-pending", "no-gsap");
  ScrollTrigger.config({ ignoreMobileResize: true });
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh, { once: true });
  document.fonts?.ready.then(refresh);
}
