import { type PointerEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import TransitionLink from "./TransitionLink";

export interface HeroSlideItem {
  images: [string, string, string];
  layout: "left-dominant" | "right-dominant" | "split-diptych" | "tri-panel";
  labelEn: string;
  labelBn: string;
  titleEn: string;
  titleBn: string;
  districtEn: string;
  districtBn: string;
}

interface HeroSliderProps {
  slides: HeroSlideItem[];
  intervalMs?: number;
}

const SLICE_COUNT = 5;

export default function HeroSlider({ slides, intervalMs = 3500 }: HeroSliderProps) {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [nextSlide, setNextSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const [halfDepth, setHalfDepth] = useState(300);

  const stageRef = useRef<HTMLDivElement>(null);
  const sliceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLElement | null)[]>([]);
  const dragStartX = useRef<number | null>(null);

  const displayIdx = isAnimating ? nextSlide : current;

  useEffect(() => {
    const updateDepth = () => {
      if (stageRef.current) {
        setHalfDepth(Math.max(180, Math.round(stageRef.current.clientHeight / 2)));
      }
    };
    updateDepth();
    window.addEventListener("resize", updateDepth);
    return () => window.removeEventListener("resize", updateDepth);
  }, []);

  const triggerSliceTransition = (targetIndex: number, direction: 1 | -1) => {
    const total = slides.length;
    const normalized = ((targetIndex % total) + total) % total;
    if (normalized === current || isAnimating) return;

    setDir(direction);
    setNextSlide(normalized);
    setIsAnimating(true);

    const cubes = sliceRefs.current.filter(Boolean) as HTMLDivElement[];
    const tl = gsap.timeline({
      onComplete: () => {
        flushSync(() => {
          setCurrent(normalized);
          setIsAnimating(false);
        });
        gsap.set(cubes, { rotationX: 0, z: -halfDepth });
      },
    });

    cubes.forEach((cube, i) => {
      const delay = direction === 1 ? i * 0.065 : (SLICE_COUNT - 1 - i) * 0.065;
      tl.fromTo(
        cube,
        { rotationX: 0, z: -halfDepth },
        {
          rotationX: direction === 1 ? -90 : 90,
          duration: 0.95,
          ease: "power3.inOut",
        },
        delay
      );
      tl.to(
        cube,
        {
          z: -halfDepth - 55,
          duration: 0.475,
          ease: "sine.out",
          yoyo: true,
          repeat: 1,
        },
        delay
      );
    });
  };

  useEffect(() => {
    const els = textRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const tween = gsap.fromTo(
      els,
      {
        y: dir * 34,
        opacity: 0,
        clipPath: dir === 1 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
      },
      {
        y: 0,
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.85,
        delay: 0.12,
        stagger: 0.07,
        ease: "expo.out",
      }
    );
    return () => {
      tween.kill();
    };
  }, [displayIdx, dir]);

  useEffect(() => {
    if (isAnimating) return;
    const id = window.setInterval(() => {
      triggerSliceTransition(current + 1, 1);
    }, intervalMs);
    return () => window.clearInterval(id);
  });

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) triggerSliceTransition(current + 1, 1);
      else triggerSliceTransition(current - 1, -1);
    }
  };

  const active = slides[displayIdx];
  const currentImg = slides[current].images[0];
  const incomingImg = slides[nextSlide].images[0];

  return (
    <section
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative h-[calc(100svh-78px)] min-h-[580px] flex flex-col justify-between bg-[var(--bg-navy)] text-white overflow-hidden select-none"
    >
      {/* Preload all 4 banner images to prevent decode stutter */}
      <div className="hidden" aria-hidden="true">
        {slides.map((s) => (
          <img key={s.images[0]} src={s.images[0]} alt="" />
        ))}
      </div>

      {/* True Centered 3D Slicebox Cuboid Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 grid grid-cols-5"
        style={{ perspective: "1600px" }}
      >
        {Array.from({ length: SLICE_COUNT }, (_, i) => {
          const bgPos = `${(i / (SLICE_COUNT - 1)) * 100}% center`;
          return (
            <div key={i} className="relative h-full w-full">
              <div
                ref={(el) => {
                  sliceRefs.current[i] = el;
                }}
                className="relative w-full h-full will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateZ(-${halfDepth}px)`,
                }}
              >
                {/* Front Face (Current Slide) */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat"
                  style={{
                    backgroundImage: `url(${currentImg})`,
                    backgroundSize: `${SLICE_COUNT * 100}% 100%`,
                    backgroundPosition: bgPos,
                    transform: `rotateX(0deg) translateZ(${halfDepth}px)`,
                    backfaceVisibility: "hidden",
                  }}
                />

                {/* Incoming Face (Top for Next, Bottom for Prev) */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat"
                  style={{
                    backgroundImage: `url(${incomingImg})`,
                    backgroundSize: `${SLICE_COUNT * 100}% 100%`,
                    backgroundPosition: bgPos,
                    transform:
                      dir === 1
                        ? `rotateX(90deg) translateZ(${halfDepth}px)`
                        : `rotateX(-90deg) translateZ(${halfDepth}px)`,
                    backfaceVisibility: "hidden",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Atmospheric Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#06112A]/90 via-[#06112A]/25 to-[#06112A]/35"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-14 pt-8 pb-10 lg:pb-12 flex-1 flex flex-col justify-between">
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-white/85">
          <span>
            {t(
              "Praasad Trade Centre · Banani, Dhaka",
              "প্রাসাদ ট্রেড সেন্টার · বনানী, ঢাকা"
            )}
          </span>
          <span
            ref={(el) => {
              textRefs.current[0] = el;
            }}
            className="hidden sm:inline-block text-[var(--accent-gold)] py-[0.1em] -my-[0.1em]"
          >
            {t(active.districtEn, active.districtBn)}
          </span>
        </div>

        {/* Bottom Editorial Masthead & 3D Slice Controls */}
        <div className="space-y-6 pt-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <p
                ref={(el) => {
                  textRefs.current[1] = el;
                }}
                className="text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] font-medium py-[0.1em] -my-[0.1em]"
              >
                0{displayIdx + 1} · {t(active.labelEn, active.labelBn)}
              </p>

              <h1
                ref={(el) => {
                  textRefs.current[2] = el;
                }}
                className="font-serif text-[clamp(2.85rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.02em] font-light text-white py-[0.12em] -my-[0.12em]"
              >
                {t(active.titleEn, active.titleBn)}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <TransitionLink
                to="/properties"
                className="inline-flex items-center gap-3 px-6 py-4 bg-white text-[#06112A] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[var(--accent-gold)] transition-colors"
              >
                <span>{t("Explore 37 Spaces", "সকল ৩৭টি প্রপার্টি দেখুন")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </TransitionLink>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => triggerSliceTransition(current - 1, -1)}
                  aria-label="Previous slide"
                  className="p-2.5 border border-white/30 bg-[#06112A]/60 text-white hover:border-[var(--accent-gold)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs tracking-[0.18em] text-white/90 min-w-[54px] text-center">
                  0{displayIdx + 1} / 0{slides.length}
                </span>
                <button
                  type="button"
                  onClick={() => triggerSliceTransition(current + 1, 1)}
                  aria-label="Next slide"
                  className="p-2.5 border border-white/30 bg-[#06112A]/60 text-white hover:border-[var(--accent-gold)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Architectural Progress Tabs */}
          <div className="hidden sm:grid grid-cols-4 gap-4 pt-4 border-t border-white/15">
            {slides.map((slide, idx) => {
              const isActive = idx === displayIdx;
              return (
                <button
                  key={slide.labelEn}
                  type="button"
                  onClick={() =>
                    triggerSliceTransition(idx, idx > current ? 1 : -1)
                  }
                  className="text-left group pt-2 relative"
                >
                  <span
                    className={`block h-[2px] w-full mb-2.5 transition-colors ${
                      isActive ? "bg-white/25" : "bg-white/15 group-hover:bg-white/35"
                    }`}
                  >
                    {isActive && (
                      <span
                        key={displayIdx}
                        style={{
                          animation: `saadSlideProgress ${intervalMs}ms linear forwards`,
                        }}
                        className="block h-full bg-[var(--accent-gold)] origin-left"
                      />
                    )}
                  </span>
                  <span
                    className={`block text-[11px] uppercase tracking-[0.16em] truncate ${
                      isActive ? "text-white font-medium" : "text-white/60"
                    }`}
                  >
                    0{idx + 1} · {t(slide.labelEn, slide.labelBn)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
