import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

const EASE = "expo.out";

export function useMotion(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const heroSplits = gsap.utils.toArray<HTMLElement>("[data-hero-split]", root);
      const splits = heroSplits.map(
        (el) => new SplitText(el, { type: "lines", mask: "lines" })
      );
      if (splits.length) {
        gsap.from(
          splits.flatMap((s) => s.lines),
          {
            yPercent: 105,
            duration: 1.05,
            stagger: 0.08,
            ease: EASE,
            clearProps: "transform",
          }
        );
      }

      const heroReveals = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", root);
      if (heroReveals.length) {
        gsap.from(heroReveals, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          delay: 0.12,
          ease: EASE,
          clearProps: "transform,opacity",
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-split]", root).forEach((el) => {
        const split = new SplitText(el, { type: "lines", mask: "lines" });
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 1.0,
          stagger: 0.08,
          ease: EASE,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: EASE,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-img-reveal]", root).forEach((box) => {
        const img = box.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: box,
            start: "top 92%",
            once: true,
          },
        });
        tl.from(box, {
          clipPath: "inset(10% 0% 0% 0%)",
          opacity: 0,
          duration: 1.05,
          ease: EASE,
          clearProps: "clipPath,opacity",
        });
        if (img) {
          tl.from(
            img,
            {
              scale: 1.12,
              duration: 1.25,
              ease: EASE,
              clearProps: "transform",
            },
            0
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((box) => {
        const img = box.querySelector("img");
        if (!img) return;
        gsap.to(img, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: box,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope, dependencies: deps }
  );
}
