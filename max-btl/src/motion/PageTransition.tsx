import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { scrollToTarget } from "./SmoothScroll";

/** Mount once near the root inside <BrowserRouter>. */
export function PageCover() {
  return <div id="page-cover" className="page-cover" aria-hidden="true" />;
}

/** Animated route transition with reduced-motion opacity fallback. */
export function useTransitionNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (to: string) => {
      const cover = document.getElementById("page-cover");
      if (!cover || to === pathname) {
        navigate(to);
        scrollToTarget(0, true);
        return;
      }

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tl = gsap.timeline({
        defaults: { ease: reduce ? "none" : "power4.inOut" },
      });

      tl.set(cover, { display: "block" })
        .fromTo(
          cover,
          reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" },
          reduce
            ? { opacity: 1, duration: 0.3 }
            : { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65 }
        )
        .add(() => {
          navigate(to);
          scrollToTarget(0, true);
        })
        .to(
          cover,
          reduce
            ? { opacity: 0, duration: 0.3, delay: 0.08 }
            : { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65, delay: 0.12 }
        )
        .set(cover, { display: "none", clearProps: "clipPath,opacity" });
    },
    [navigate, pathname]
  );
}
