import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function BlogPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope);

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4"
          >
            {t("Real Estate Press & Insights", "রিয়েল এস্টেট সংবাদ ও বিশ্লেষণ")}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02]"
          >
            {t("Our Recent Blogs", "সাম্প্রতিক ব্লগ")}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {company.blogs.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              className="group bg-white border border-[var(--border-light)] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-navy)]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold-deep)] mb-2">
                    {post.date} · {post.source}
                  </p>
                  <h2 className="font-serif text-2xl leading-snug group-hover:text-[var(--accent-gold-deep)] transition-colors">
                    {post.title}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <span>{t("Read External Article", "মূল প্রতিবেদন পড়ুন")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
