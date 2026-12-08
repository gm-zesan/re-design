import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import SafeImage from "./SafeImage";
import { type TravelPackage } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";

interface PackageCardProps {
  item: TravelPackage;
  aspect?: "portrait" | "landscape";
}

export default function PackageCard({ item, aspect = "landscape" }: PackageCardProps) {
  const { t } = useLang();

  return (
    <article className="group border-b border-[var(--line)] pb-7">
      <TransitionLink to={`/package/${item.slug}`} className="block">
        <div
          data-img-reveal
          className={`media-frame w-full bg-surface border border-[var(--line)] ${
            aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
          }`}
        >
          <SafeImage
            src={item.image}
            alt={item.title}
            fallbackLabel={item.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.12em] text-mute">
              <span>{t(item.location, item.locationBn)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-accent font-medium">{item.badge ?? item.category}</span>
            </div>
            <h3 className="font-display text-2xl lg:text-3xl font-normal tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
              {t(item.title, item.titleBn)}
            </h3>
            <p className="text-[15px] text-mute tabular-nums">
              {item.price}{" "}
              {item.originalPrice && (
                <span className="line-through opacity-60 mr-2">{item.originalPrice}</span>
              )}
              · {item.duration} · ★ {item.rating}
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
