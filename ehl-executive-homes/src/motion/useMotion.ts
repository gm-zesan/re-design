import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Full GSAP choreography (no early reduce intercept) + rAF ScrollTrigger.refresh().
 */
export function useMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const $ = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, scope.current!);
      const desktop = window.matchMedia("(min-width: 768px)").matches;

      /* 0. Hero entrance */
      $("[data-hero-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 54, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            delay: 0.08,
            ease: "expo.out",
          }
        );
      });

      $("[data-hero-reveal]").forEach((el, i) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          { opacity: 1, y: 0, duration: 0.95, delay: 0.22 + i * 0.12, ease: "expo.out" }
        )
      );

      /* 1. Scroll Headlines */
      $("[data-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.0,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      /* 2. Fade + rise */
      $("[data-reveal]").forEach((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        )
      );

      /* 3. Staggered groups */
      $("[data-stagger]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stagger-item]", group);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          }
        );
      });

      /* 4. Image wipe + scale 1.24 -> 1 */
      $("[data-img-reveal]").forEach((frame) => {
        const inner = frame.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        });
        tl.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut" }
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.24 }, { scale: 1, duration: 1.45, ease: "expo.out" }, 0);
        }
      });

      /* 5. Statement highlight (line-by-line 12% -> 100% opacity scrub) */
      $("[data-highlight]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.lines,
              { opacity: 0.12 },
              {
                opacity: 1,
                stagger: 0.35,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top 85%", end: "center 35%", scrub: 0.4 },
              }
            ),
        });
      });

      /* 6. Split panels meeting at center */
      $("[data-split-panels]").forEach((group) => {
        const left = group.querySelector<HTMLElement>("[data-panel-left]");
        const right = group.querySelector<HTMLElement>("[data-panel-right]");
        if (left) {
          gsap.fromTo(
            left,
            { opacity: 0, x: desktop ? -56 : -20 },
            {
              opacity: 1,
              x: 0,
              duration: 1.05,
              ease: "expo.out",
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            }
          );
        }
        if (right) {
          gsap.fromTo(
            right,
            { opacity: 0, x: desktop ? 56 : 20 },
            {
              opacity: 1,
              x: 0,
              duration: 1.05,
              ease: "expo.out",
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            }
          );
        }
      });

      /* 7. SIGNATURE: Pinned Split-Word Aperture-to-Full-Bleed */
      $("[data-grow]").forEach((section) => {
        const frame = section.querySelector<HTMLElement>(".frame");
        if (!frame) return;
        const inner = frame.querySelector("img");
        const leftWord = section.querySelector<HTMLElement>("[data-grow-left]");
        const rightWord = section.querySelector<HTMLElement>("[data-grow-right]");

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: desktop
            ? {
                trigger: section,
                start: "top top",
                end: "+=85%",
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                refreshPriority: 1,
              }
            : {
                trigger: section,
                start: "top 85%",
                end: "center 35%",
                scrub: 0.45,
                refreshPriority: 1,
              },
        });
        tl.fromTo(
          frame,
          { clipPath: desktop ? "inset(18% 28% 18% 28%)" : "inset(8% 6% 8% 6%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.28 }, { scale: 1, duration: 1 }, 0);
        }
        if (desktop && leftWord) {
          tl.fromTo(
            leftWord,
            { xPercent: 0, opacity: 1 },
            { xPercent: -65, opacity: 0.08, duration: 0.9 },
            0
          );
        }
        if (desktop && rightWord) {
          tl.fromTo(
            rightWord,
            { xPercent: 0, opacity: 1 },
            { xPercent: 65, opacity: 0.08, duration: 0.9 },
            0
          );
        }
      });

      /* 8. Scroll-scrubbed architectural marquee */
      $("[data-scroll-marquee]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-scroll-marquee-track]");
        if (!track) return;
        gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -25,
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
