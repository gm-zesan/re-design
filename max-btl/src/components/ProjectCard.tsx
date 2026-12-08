import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import SafeImage from "./SafeImage";
import { type Project } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";

interface ProjectCardProps {
  project: Project;
  aspect?: "portrait" | "landscape";
}

export default function ProjectCard({ project, aspect = "portrait" }: ProjectCardProps) {
  const { t } = useLang();

  const statusLabel = project.soldOut
    ? t("Sold Out", "বিক্রিত")
    : project.status === "completed"
    ? t("Completed", "সমাপ্ত")
    : project.status === "ongoing"
    ? t("Ongoing", "চলমান")
    : t("Upcoming", "আসন্ন");

  return (
    <article className="group border-b border-[var(--line)] pb-8">
      <TransitionLink to={`/projects/${project.slug}`} className="block">
        <div
          data-img-reveal
          className={`media-frame w-full bg-surface ${
            aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
          }`}
        >
          <SafeImage
            src={project.heroImage}
            alt={`${project.name} — ${project.area}`}
            fallbackLabel={project.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-mute">
              <span>{project.area}</span>
              <span aria-hidden="true">/</span>
              <span className={project.soldOut ? "text-ink font-medium" : "text-accent-ink font-medium"}>
                {statusLabel}
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-light tracking-[-0.02em] text-ink group-hover:opacity-75 transition-opacity">
              {t(project.name, project.nameBn)}
            </h3>
            <p className="mt-1 text-[15px] text-mute tabular-nums">
              {project.unitSizeRange} · {project.floors}
            </p>
          </div>
          <span
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--line)] group-hover:bg-ink group-hover:text-ground transition-colors"
            aria-hidden="true"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}
