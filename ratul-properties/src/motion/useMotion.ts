import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * One hook per page. Direct useGSAP context (no nested matchMedia conflicts).
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const $ = (sel: string) =>
        gsap.utils.toArray<HTMLElement>(sel, scope.current!);

      const desktop = window.matchMedia("(min-width: 768px)").matches;

      /* 0. Immediate Hero entrance on mount */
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
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay: 0.22 + i * 0.12,
            ease: "expo.out",
          }
        )
      );

      $("[data-hero-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 0, scale: 1.04 },
          {
            yPercent: 14,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      /* 1. Scroll Headlines (mask-reveal + rise) */
      $("[data-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 44, clipPath: "inset(0% 0% 100% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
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
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        )
      );

      /* 2b. Staggered groups */
      $("[data-stagger]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>(
          "[data-stagger-item]",
          group
        );
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 44 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          }
        );
      });

      /* 2c. 3D Perspective Flip-In for stats/numbers */
      $("[data-flip-group]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>(
          "[data-flip-item]",
          group
        );
        if (!items.length) return;
        gsap.fromTo(
          items,
          {
            opacity: 0,
            y: 48,
            rotateX: 45,
            transformPerspective: 900,
            transformOrigin: "center top",
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.05,
            stagger: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          }
        );
      });

      /* 2d. Column counter-parallax on desktop grids */
      if (desktop) {
        $("[data-col-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 50 },
            {
              y: -50,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }

      /* 3. Image wipe + scale 1.24 -> 1 */
      $("[data-img-reveal]").forEach((frame) => {
        const inner = frame.querySelector("img, .media-inner");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: "top 86%", once: true },
        });
        tl.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power4.inOut",
          }
        );
        if (inner) {
          tl.fromTo(
            inner,
            { scale: 1.24 },
            { scale: 1, duration: 1.45, ease: "expo.out" },
            0
          );
        }
      });

      /* 4. Parallax inside fixed frame */
      const drift = desktop ? 8 : 6;
      $("[data-parallax]").forEach((frame) => {
        const inner = frame.querySelector("img, .media-inner");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      /* 5. Hairlines */
      $("[data-line]").forEach((el) =>
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        )
      );

      /* 6. Statement highlight (line-by-line opacity scrub, font-aware) */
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
                stagger: 0.5,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 78%",
                  end: "bottom 38%",
                  scrub: 0.3,
                },
              }
            ),
        });
      });

      /* 7. Counters */
      const fmt = new Intl.NumberFormat(
        document.documentElement.lang === "bn" ? "bn-BD" : "en-US"
      );
      $("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        if (Number.isNaN(target)) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = fmt.format(Math.round(o.v));
          },
          onComplete: () => {
            el.textContent = fmt.format(target);
          },
        });
      });

      /* SIGNATURE A: Pinned Split-title + center aperture grows to full-bleed */
      $("[data-grow]").forEach((section) => {
        const frame = section.querySelector<HTMLElement>(".frame");
        if (!frame) return;
        const inner = frame.querySelector("img, .media-inner");
        const leftWord = section.querySelector<HTMLElement>("[data-grow-left]");
        const rightWord =
          section.querySelector<HTMLElement>("[data-grow-right]");
        const caption = section.querySelector<HTMLElement>(
          "[data-grow-caption]"
        );

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: desktop
            ? {
                trigger: section,
                start: "top top",
                end: "+=90%",
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              }
            : {
                trigger: section,
                start: "top 85%",
                end: "center 35%",
                scrub: 0.5,
              },
        });

        tl.fromTo(
          frame,
          {
            clipPath: desktop
              ? "inset(20% 30% 20% 30%)"
              : "inset(10% 8% 10% 8%)",
          },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0
        );

        if (inner) {
          tl.fromTo(inner, { scale: 1.32 }, { scale: 1, duration: 1 }, 0);
        }

        if (desktop && leftWord && rightWord) {
          tl.fromTo(
            leftWord,
            { xPercent: 0, opacity: 1 },
            { xPercent: -65, opacity: 0.08, duration: 0.85 },
            0
          ).fromTo(
            rightWord,
            { xPercent: 0, opacity: 1 },
            { xPercent: 65, opacity: 0.08, duration: 0.85 },
            0
          );
        }

        if (caption) {
          tl.fromTo(
            caption,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4 },
            0.55
          );
        }
      });

      /* 2e. Carousel entrance glide */
      $("[data-carousel-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: 90, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      /* 2f. Testimonials horizontal curtain wipe */
      $("[data-quote-group]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>(
          "[data-quote-item]",
          group
        );
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, x: -32, clipPath: "inset(0% 100% 0% 0%)" },
          {
            opacity: 1,
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            stagger: 0.16,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          }
        );
      });

      /* 2g. Split panels meeting in the center */
      $("[data-split-panels]").forEach((group) => {
        const left = group.querySelector<HTMLElement>("[data-panel-left]");
        const right = group.querySelector<HTMLElement>("[data-panel-right]");
        if (left) {
          gsap.fromTo(
            left,
            { opacity: 0, x: desktop ? -64 : -24 },
            {
              opacity: 1,
              x: 0,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: group, start: "top 86%", once: true },
            }
          );
        }
        if (right) {
          gsap.fromTo(
            right,
            { opacity: 0, x: desktop ? 64 : 24 },
            {
              opacity: 1,
              x: 0,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: group, start: "top 86%", once: true },
            }
          );
        }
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
