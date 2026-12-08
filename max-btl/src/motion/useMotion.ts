import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * One hook per page. Mark up elements with data attributes:
 *  data-split        line-mask headline            data-img-reveal   image wipe + scale 1.25 -> 1
 *  data-reveal       fade + 24px rise              data-parallax     image drifts +-8% inside its frame
 *  data-line         hairline draws left -> right  data-highlight    statement goes muted -> ink word by word
 *  data-count="2007" number counter                data-grow         SIGNATURE A: media grows to full-bleed
 */
export function useMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const $ = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, scope.current!);

      const once = (trigger: Element, vh = 0.8) => ({
        trigger,
        once: true,
        start: () =>
          Math.min(
            trigger.getBoundingClientRect().top + window.scrollY - window.innerHeight * vh,
            Math.max(0, ScrollTrigger.maxScroll(window) - 2)
          ),
      });

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 768px)").matches;

      if (reduce) {
        $("[data-reveal],[data-split],[data-img-reveal],[data-highlight],[data-grow]").forEach(
          (el) =>
            gsap.fromTo(
              el,
              { opacity: 0 },
              { opacity: 1, duration: 0.5, ease: "none", scrollTrigger: once(el) }
            )
        );
        return;
      }

      /* 1. Line-mask headlines */
      $("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.lines,
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.08,
                scrollTrigger: once(el, 0.88),
              }
            ),
        });
      });

      /* 2. Fade + rise */
      $("[data-reveal]").forEach((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.0, ease: "expo.out", scrollTrigger: once(el, 0.8) }
        )
      );

      /* 2b. Staggered grid/list items */
      $("[data-stagger]").forEach((container) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stagger-item]", container);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: once(container, 0.8),
          }
        );
      });

      /* 3. Image wipe + scale 1.25 -> 1 */
      $("[data-img-reveal]").forEach((frame) => {
        const img = frame.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: once(frame, 0.88) });
        tl.fromTo(
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut" }
        );
        if (img) {
          tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
        }
      });

      /* 4. Parallax inside fixed frame */
      const drift = desktop ? 8 : 6;
      $("[data-parallax]").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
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
            scrollTrigger: once(el, 0.9),
          }
        )
      );

      /* 6. Word-by-word thesis illumination */
      $("[data-highlight]").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 48%",
              scrub: 0.3,
            },
          }
        );
      });

      /* 7. Counters */
      const fmt = new Intl.NumberFormat(
        document.documentElement.lang === "bn" ? "bn-BD" : "en-US"
      );
      $("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: once(el, 0.9),
          onUpdate: () => {
            el.textContent = fmt.format(Math.round(o.v));
          },
          onComplete: () => {
            el.textContent = fmt.format(target);
          },
        });
      });

      /* SIGNATURE A: Aperture-to-full-bleed grow (once per site) */
      $("[data-grow]").forEach((section) => {
        const frame = section.querySelector<HTMLElement>(".frame");
        if (!frame) return;
        const img = frame.querySelector("img");
        const st = {
          trigger: section,
          start: "top 82%",
          end: "top 12%",
          scrub: 0.6,
          refreshPriority: 1,
        };
        gsap.fromTo(
          frame,
          { clipPath: desktop ? "inset(18% 24% 18% 24%)" : "inset(10% 8% 10% 8%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st }
        );
        if (img) {
          gsap.fromTo(img, { scale: 1.28 }, { scale: 1, ease: "none", scrollTrigger: { ...st } });
        }
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

export const refreshMotion = () => ScrollTrigger.refresh();
