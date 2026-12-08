import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Multi-Tech Real Estate GSAP Motion:
 *  - data-hero-split / data-hero-reveal   Hero entrance
 *  - data-story / data-story-panel        Pinned 4-chapter dossier (desktop)
 *  - data-highlight                       Line-by-line opacity 0.12 -> 1 scrub
 *  - data-split-panels                    Left/Right panels meeting at center
 *  - data-line                            Blueprint hairline draw
 */
export function useMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const $ = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, scope.current!);
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const cleanups: Array<() => void> = [];

      /* 0. Hero entrance */
      $("[data-hero-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50, clipPath: "inset(0% 0% 100% 0%)" },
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
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.2 + i * 0.12, ease: "expo.out" }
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

      /* 3. Blueprint hairlines */
      $("[data-line]").forEach((el) =>
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        )
      );

      /* 4. Statement highlight (line-by-line 12% -> 100% opacity scrub) */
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

      /* 5. Split panels meeting at center */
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

      /* 6. Staggered rows */
      $("[data-stagger]").forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stagger-item]", group);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 36 },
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

      /* 7. SIGNATURE: Pinned 4-chapter architectural story (desktop only) */
      if (desktop) {
        $("[data-story]").forEach((section) => {
          const panels = gsap.utils.toArray<HTMLElement>("[data-story-panel]", section);
          if (panels.length < 2) return;
          section.classList.add("is-pinned");
          gsap.set(panels.slice(1), { autoAlpha: 0 });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${panels.length * 65}%`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });
          panels.forEach((p, i) => {
            if (!i) return;
            tl.to(panels[i - 1], { autoAlpha: 0, duration: 0.35 }, i)
              .fromTo(
                p,
                { autoAlpha: 0, y: 24 },
                { autoAlpha: 1, y: 0, duration: 0.45 },
                i
              )
              .fromTo(
                p.querySelector("img"),
                { scale: 1.14 },
                { scale: 1, duration: 1 },
                i
              );
          });
          cleanups.push(() => section.classList.remove("is-pinned"));
        });
      }

      /* 8. Scrubbed aperture-to-full-bleed */
      $("[data-grow]").forEach((section) => {
        const frame = section.querySelector<HTMLElement>(".frame");
        if (!frame) return;
        const inner = frame.querySelector("img");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "center 35%",
            scrub: 0.45,
            refreshPriority: 1,
          },
        });
        tl.fromTo(
          frame,
          { clipPath: desktop ? "inset(14% 20% 14% 20%)" : "inset(8% 6% 8% 6%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0
        );
        if (inner) {
          tl.fromTo(inner, { scale: 1.24 }, { scale: 1, duration: 1 }, 0);
        }
      });

      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(rafId);
        cleanups.forEach((fn) => fn());
      };
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

export const refreshMotion = () => ScrollTrigger.refresh();
