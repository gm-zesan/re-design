import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import { COMPANY, TESTIMONIALS } from "../data/company";

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Sister Concern of {COMPANY.parentGroup} · Established {COMPANY.founded}
        </p>
        <h1
          data-split
          className="mt-4 font-display text-title font-light max-w-[16ch]"
        >
          About Ratul Properties Limited
        </h1>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-ink/15 pt-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Who We Are
            </p>
            <p className="mt-4 font-display text-3xl font-light">
              One-stop property solutions in Bangladesh.
            </p>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] leading-[1.7] text-ink/90">
            {COMPANY.intro.map((para, i) => (
              <p key={i} data-reveal>
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Vision, Mission, Values */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 border-y border-ink/15">
          <div className="py-10 md:pr-8 md:border-r border-ink/15" data-reveal>
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              01 · Vision
            </p>
            <h2 className="mt-3 font-display text-3xl font-light">
              Industry Leadership
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-ink/85">
              {COMPANY.vision}
            </p>
          </div>
          <div
            className="py-10 md:px-8 border-t md:border-t-0 md:border-r border-ink/15"
            data-reveal
          >
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              02 · Mission
            </p>
            <h2 className="mt-3 font-display text-3xl font-light">
              Integrity &amp; Convenience
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-ink/85">
              {COMPANY.mission}
            </p>
          </div>
          <div
            className="py-10 md:pl-8 border-t md:border-t-0 border-ink/15"
            data-reveal
          >
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              03 · Values
            </p>
            <h2 className="mt-3 font-display text-3xl font-light">
              Communication &amp; Care
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-ink/85">
              {COMPANY.values}
            </p>
          </div>
        </div>

        {/* 6 Core Services */}
        <div className="mt-20">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            Our Services
          </p>
          <h2
            data-split
            className="mt-3 font-display text-statement font-light"
          >
            Comprehensive Real Estate Solutions
          </h2>

          <div className="mt-10 border-t border-ink/15">
            {COMPANY.services.map((srv, idx) => (
              <div
                key={srv.title}
                data-reveal
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 border-b border-ink/15 items-baseline"
              >
                <span className="md:col-span-1 text-[13px] tabular-nums text-mute">
                  0{idx + 1}
                </span>
                <h3 className="md:col-span-4 font-display text-2xl md:text-3xl font-normal">
                  {srv.title}
                </h3>
                <p className="md:col-span-7 text-[15px] text-mute leading-relaxed">
                  {srv.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            Client Feedback
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                data-reveal
                className="border border-ink/15 bg-surface p-8"
              >
                <p className="text-[15px] leading-[1.7] text-ink/90">
                  “{t.quote}”
                </p>
                <footer className="mt-6">
                  <p className="font-medium text-[15px]">{t.name}</p>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                    {t.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <TransitionLink
            to="/properties"
            className="btn inline-flex h-12 items-center gap-2 bg-ink px-6 text-[14px] font-medium text-ground"
          >
            <span>Browse All Properties</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
          <TransitionLink
            to="/contact"
            className="btn inline-flex h-12 items-center gap-2 border border-ink px-6 text-[14px] font-medium hover:bg-ink hover:text-ground"
          >
            <span>Contact Rupayan Center Office</span>
          </TransitionLink>
        </div>
      </section>
    </main>
  );
}
