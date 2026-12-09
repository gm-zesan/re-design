import gsap from "gsap";

export function PageCover() {
  return (
    <div
      id="page-curtain"
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-[var(--bg-basalt)] pointer-events-none origin-bottom"
      style={{ transform: "scaleY(0)" }}
    />
  );
}

export function playPageOut(done: () => void) {
  const el = document.getElementById("page-curtain");
  if (!el) {
    done();
    return;
  }
  gsap.fromTo(
    el,
    { scaleY: 0, transformOrigin: "bottom" },
    {
      scaleY: 1,
      duration: 0.38,
      ease: "expo.inOut",
      onComplete: () => {
        done();
        gsap.to(el, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.45,
          delay: 0.05,
          ease: "expo.inOut",
        });
      },
    }
  );
}
