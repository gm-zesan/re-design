import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import { scrollToTarget } from "../motion/SmoothScroll";
import TransitionLink from "../components/TransitionLink";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const project = projects.find((p) => p.slug === slug) ?? projects[0];
  useMotion(rootRef, [project.slug]);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-12 lg:pt-16 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-mute">
          <TransitionLink to="/projects" className="hover:text-ink">
            {t("Projects", "প্রকল্পসমূহ")}
          </TransitionLink>
          <span aria-hidden="true">/</span>
          <span>{project.area}</span>
          <span aria-hidden="true">/</span>
          <span className="text-accent font-medium">
            {project.status === "ongoing" ? t("Ongoing", "চলমান") : t("Handed Over", "হস্তান্তরিত")}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 data-split className="font-display text-title font-normal tracking-[-0.03em]">
              {t(project.name, project.nameBn)}
            </h1>
            <p className="mt-3 text-lead text-mute">{t(project.location, project.locationBn)}</p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToTarget("#enquire")}
              className="btn h-12 px-7 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2"
            >
              <span>{t("Inquire Now", "জিজ্ঞাসা করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="aspect-[16/9] w-full bg-surface border border-[var(--line)] overflow-hidden">
          <img
            src={project.heroImage}
            alt={project.name}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-[var(--line)] mt-8 bg-surface">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          <div className="py-5 px-4">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">Location</span>
            <span className="mt-1 block text-[16px] font-medium">{project.area}</span>
          </div>
          <div className="py-5 px-4">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">Unit Sizes</span>
            <span className="mt-1 block text-[16px] font-medium tabular-nums">{project.unitSizes}</span>
          </div>
          <div className="py-5 px-4">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">Structure</span>
            <span className="mt-1 block text-[16px] font-medium">{project.floors}</span>
          </div>
          <div className="py-5 px-4">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">Front Road</span>
            <span className="mt-1 block text-[16px] font-medium">{project.road}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-normal">{t("Overview & Features", "বিবরণ ও সুবিধাসমূহ")}</h2>
            <p className="text-[17px] text-mute leading-relaxed">{t(project.summary, project.summaryBn)}</p>
            <ul className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {project.amenities.map((a) => (
                <li key={a} className="py-3 text-[15px] text-ink">{a}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-normal mb-5">{t("Unit Configurations", "ইউনিট বিন্যাস")}</h2>
            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {project.units.map((u) => (
                <div key={u.label} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-medium text-ink">{u.label} — {u.size}</span>
                    <span className="block text-[14px] text-mute">{u.layout}</span>
                  </div>
                  <span className="text-[12px] uppercase tracking-[0.1em] text-accent font-medium">
                    {u.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {project.floorPlans.length > 0 && (
        <section className="bg-surface py-section border-b border-[var(--line)]">
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            <h2 className="font-display text-4xl font-normal mb-8">
              {t("Presentation Floor Plans", "ফ্লোর প্ল্যান")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.floorPlans.map((plan, idx) => (
                <div key={plan} className="border border-[var(--line)] bg-ground p-4">
                  <img
                    src={plan}
                    alt={`${project.name} floor plan ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="enquire" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-4xl font-normal">{t("Sales Inquiry", "বিক্রয় পরামর্শ")}</h2>
            <p className="text-mute">{t("Contact our project sales desk directly:", "সরাসরি প্রজেক্ট সেলস ডেস্কে যোগাযোগ করুন:")}</p>
            <a
              href={`tel:${project.contactPhone.replace(/[^+\d]/g, "")}`}
              className="btn h-11 px-5 bg-ink text-surface inline-flex items-center gap-2 text-[14px] tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{project.contactPhone}</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-ink p-8 bg-surface inline-flex items-center gap-2">
                <Check className="w-5 h-5" aria-hidden="true" />
                <span>{t("Inquiry submitted for", "আপনার অনুরোধ গৃহীত হয়েছে:")} {project.name}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <input
                  id="pd-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={t("Full Name", "পূর্ণ নাম")}
                  className="h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                />
                <input
                  id="pd-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder={t("Phone Number", "ফোন নম্বর")}
                  className="h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 btn h-12 px-8 bg-ink text-surface text-[15px] font-medium justify-self-start"
                >
                  {t("Request Brochure & Pricing", "ব্রোশিউর ও মূল্য জানুন")}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
