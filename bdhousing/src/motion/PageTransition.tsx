import gsap from "gsap";

export function PageCover() {
  return (
    <div
      id="page-curtain"
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-[var(--bg-dark)] pointer-events-none origin-bottom"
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
      duration: 0.36,
      ease: "expo.inOut",
      onComplete: () => {
        done();
        gsap.to(el, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.42,
          delay: 0.04,
          ease: "expo.inOut",
        });
      },
    }
  );
}
