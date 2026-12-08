import { useMemo, useRef, useState } from "react";
import { projects, type ProjectArea, type ProjectStatus } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import ProjectCard from "../components/ProjectCard";
import TransitionLink from "../components/TransitionLink";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>("all");
  const [areaFilter, setAreaFilter] = useState<"all" | ProjectArea>("all");

  useMotion(rootRef, [statusFilter, areaFilter]);

  const areas: Array<"all" | ProjectArea> = [
    "all",
    "Gulshan-2",
    "New DOHS, Mohakhali",
    "Cox's Bazar",
    "Jolshiri Abashon",
    "Lalmatia",
    "Wari",
  ];

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (areaFilter !== "all" && p.area !== areaFilter) return false;
      return true;
    });
  }, [statusFilter, areaFilter]);

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-10 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {t("Architectural Portfolio", "স্থাপত্যিক পোর্টফোলিও")}
        </p>
        <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 data-split className="font-display text-title font-light tracking-[-0.03em]">
            {t("Projects & Landmarks", "প্রকল্প ও স্থাপনাসমূহ")}
          </h1>
          <TransitionLink
            to="/jolshiri"
            className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink self-start"
          >
            <span>{t("Jolshiri 16-Plot Directory", "জলসিঁড়ি ১৬-প্লট ডিরেক্টরি")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(["all", "ongoing", "completed", "upcoming"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`h-10 px-4 border font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  statusFilter === st
                    ? "bg-accent text-[#101113] border-accent font-semibold"
                    : "border-[var(--line)] text-ink hover:border-accent"
                }`}
              >
                {st === "all"
                  ? t("All Status", "সকল")
                  : st === "ongoing"
                  ? t("Ongoing (19)", "চলমান (১৯)")
                  : st === "completed"
                  ? t("Completed (5)", "সমাপ্ত (৫)")
                  : t("Upcoming", "আসন্ন")}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="area-select" className="text-[12px] uppercase tracking-[0.12em] text-mute">
              {t("Location:", "অবস্থান:")}
            </label>
            <select
              id="area-select"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value as "all" | ProjectArea)}
              className="h-10 px-3 border border-[var(--line)] bg-ground text-[14px] text-ink"
            >
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a === "all" ? t("All Locations", "সকল এলাকা") : a}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        {statusFilter === "upcoming" ? (
          <div className="py-16 px-6 text-center border border-[var(--line)] bg-surface space-y-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
              {t("Upcoming Releases", "আসন্ন প্রকল্প")}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-medium">
              {t("Next Project is Coming Soon.", "পরবর্তী প্রকল্প শীঘ্রই আসছে।")}
            </h2>
            <p className="text-mute max-w-xl mx-auto">
              {t(
                "Register with our advisory desk for priority updates on upcoming residential and commercial developments in Dhaka and Cox's Bazar.",
                "ঢাকা ও কক্সবাজারের আসন্ন প্রকল্পগুলোর অগ্রিম তথ্যের জন্য আমাদের উপদেষ্টা ডেস্কে নিবন্ধন করুন।"
              )}
            </p>
            <TransitionLink
              to="/contact"
              className="btn h-11 px-6 bg-accent text-[#101113] text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>{t("Register Priority Interest", "অগ্রিম আগ্রহ নিবন্ধন করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center border border-[var(--line)] bg-surface">
            <p className="text-lg text-mute">
              {t(
                "No projects match this filter combination.",
                "এই ফিল্টারে কোনো প্রকল্প পাওয়া যায়নি।"
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter("all");
                setAreaFilter("all");
              }}
              className="mt-4 btn h-10 px-5 bg-ink text-ground text-sm"
            >
              {t("Reset Filters", "ফিল্টার রিসেট করুন")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
