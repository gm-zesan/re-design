import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import SafeImage from "./SafeImage";
import { type Project } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";

interface ProjectCardProps {
  project: Project;
  aspect?: "portrait" | "landscape" | "prospectus";
}

export default function ProjectCard({ project, aspect = "portrait" }: ProjectCardProps) {
  const { t } = useLang();

  const frameClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : "aspect-[16/10]";

  const imgClass =
    aspect === "prospectus"
      ? "w-full h-full object-cover bg-surface"
      : "w-full h-full object-cover";

  return (
    <article className="group border-b border-[var(--line)] pb-7">
      <TransitionLink to={`/projects/${project.slug}`} className="block">
        <div
          data-img-reveal
          className={`media-frame w-full bg-ground border border-[var(--line)] ${frameClass}`}
        >
          <SafeImage
            src={project.heroImage}
            alt={`${project.name} — ${project.area}`}
            fallbackLabel={project.name}
            loading="lazy"
            className={imgClass}
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-mute">
              <span>{project.area}</span>
              <span aria-hidden="true">/</span>
              <span
                className={
                  project.status === "ongoing"
                    ? "text-emerald font-medium"
                    : "text-accent font-medium"
                }
              >
                {project.status === "ongoing"
                  ? t("Ongoing", "চলমান")
                  : t("Handover", "হস্তান্তরিত")}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-3xl font-normal tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
              {t(project.name, project.nameBn)}
            </h3>
            <p className="mt-1 text-[15px] text-mute line-clamp-1">
              {t(project.location, project.locationBn)}
            </p>
          </div>
          <span
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--line)] group-hover:bg-ink group-hover:text-surface transition-colors"
            aria-hidden="true"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}
