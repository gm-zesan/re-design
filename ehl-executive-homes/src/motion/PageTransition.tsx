import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { scrollToTarget } from "./SmoothScroll";

export function PageCover() {
  return <div id="page-cover" className="page-cover" aria-hidden="true" />;
}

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

      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });
      tl.set(cover, { display: "block" })
        .fromTo(
          cover,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65 }
        )
        .add(() => {
          navigate(to);
          scrollToTarget(0, true);
        })
        .to(cover, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65, delay: 0.12 })
        .set(cover, { display: "none", clearProps: "clipPath" });
    },
    [navigate, pathname]
  );
}
