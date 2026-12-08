import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Tourgull Travel-Native GSAP Motion:
 *  - data-hero-split / data-hero-reveal   Hero entrance
 *  - data-horizontal-rail                 Pinned horizontal destination rail (desktop)
 *  - data-route-line                      Progressive SVG/border route-draw on scroll
 *  - data-horizon-reveal                  Left-to-right horizon wipe on travel cards
 *  - data-velocity-track                  Scroll-velocity kinetic marquee
 *  - data-float                           Subtle vertical depth drift on postcard stack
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

      /* 1. Scroll Headlines */
      $("[data-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36, clipPath: "inset(0% 0% 100% 0%)" },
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
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        )
      );

      /* 3. Horizon wipe (left -> right) for travel photography */
      $("[data-horizon-reveal], [data-img-reveal]").forEach((frame) => {
        const inner = frame.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        });
        tl.fromTo(
          frame,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power4.inOut" }
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.35, ease: "expo.out" }, 0);
        }
      });

      /* 4. SIGNATURE A: Pinned Horizontal Destination Rail (desktop) */
      if (desktop) {
        $("[data-horizontal-rail]").forEach((section) => {
          const track = section.querySelector<HTMLElement>("[data-rail-track]");
          if (!track) return;
          const getScrollAmount = () => -(track.scrollWidth - section.clientWidth + 96);
          gsap.to(track, {
            x: getScrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(600, track.scrollWidth - section.clientWidth)}`,
              pin: true,
              scrub: 0.65,
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });
        });
      }

      /* 5. Progressive Route Line Draw */
      $("[data-route-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "top 30%",
              scrub: 0.4,
            },
          }
        );
      });

      /* 6. Floating postcard depth */
      $("[data-float]").forEach((el) => {
        const shift = Number(el.dataset.float || 24);
        gsap.fromTo(
          el,
          { y: shift },
          {
            y: -shift,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      /* 7. Kinetic destination ticker */
      $("[data-velocity-track]").forEach((track) => {
        gsap.to(track, {
          xPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: track.parentElement || track,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      });

      /* 8. Staggered items */
      $("[data-stagger]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stagger-item]", group);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          }
        );
      });

      /* 9. Statement highlight (if used on subpages) */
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

      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(rafId);
      };
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

export const refreshMotion = () => ScrollTrigger.refresh();
