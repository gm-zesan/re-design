import gsap from "gsap";

export function PageCover() {
  return <div className="page-cover" aria-hidden="true" />;
}

export function coverOut(): Promise<void> {
  const el = document.querySelector<HTMLElement>(".page-cover");
  if (!el) return Promise.resolve();
  return new Promise((resolve) => {
    gsap.set(el, { display: "block", clipPath: "inset(100% 0% 0% 0%)" });
    gsap.to(el, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.42,
      ease: "power4.inOut",
      onComplete: resolve,
    });
  });
}

export function coverIn(): void {
  const el = document.querySelector<HTMLElement>(".page-cover");
  if (!el) return;
  gsap.to(el, {
    clipPath: "inset(0% 0% 100% 0%)",
    duration: 0.48,
    ease: "power4.inOut",
    onComplete: () => {
      gsap.set(el, { display: "none" });
    },
  });
}
