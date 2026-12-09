import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Full GSAP choreography (no early reduce intercept) + rAF ScrollTrigger.refresh().
 */
export function useMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const $ = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, scope.current!);

      $("[data-hero-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            delay: 0.06,
            ease: "expo.out",
          }
        );
      });

      $("[data-hero-reveal]").forEach((el, i) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.18 + i * 0.1, ease: "expo.out" }
        )
      );

      $("[data-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      $("[data-reveal]").forEach((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        )
      );

      $("[data-img-reveal]").forEach((el) => {
        const img = el.querySelector<HTMLElement>("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.95, ease: "expo.out" },
          0
        );
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.18 },
            { scale: 1, duration: 1.15, ease: "expo.out" },
            0
          );
        }
      });

      $("[data-scroll-marquee]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-scroll-marquee-track]");
        if (!track) return;
        gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      });

      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(rafId);
      };
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

export const refreshMotion = () => ScrollTrigger.refresh();
