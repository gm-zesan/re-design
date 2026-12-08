import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const isIOS = () =>
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/** Mount once inside <BrowserRouter>. Lenis = desktop mouse only. iOS gets normalizeScroll. */
export default function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)",
      () => {
        const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
        window.__lenis = lenis;
        const tick = (t: number) => lenis.raf(t * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        return () => {
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
          delete window.__lenis;
        };
      }
    );

    mm.add("(prefers-reduced-motion: no-preference) and (pointer: coarse)", () => {
      if (!isIOS()) return;
      ScrollTrigger.normalizeScroll(true);
      return () => {
        ScrollTrigger.normalizeScroll(false);
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}

/** Anchor links / route changes that must work with and without Lenis. */
export function scrollToTarget(target: string | number, immediate = false) {
  if (window.__lenis) {
    window.__lenis.scrollTo(target as string | number, { immediate });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  } else {
    document
      .querySelector(target)
      ?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}
