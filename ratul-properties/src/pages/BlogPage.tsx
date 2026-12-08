import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import { BLOG_POSTS } from "../data/blogs";

export default function BlogPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Real Estate Industry · Guides &amp; Insights
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] text-mute">
          Practical guides on home loans, mortgages, location selection, and
          buying or renting property in Dhaka and Bangladesh.
        </p>

        <div data-stagger className="mt-14 border-t border-ink/15">
          {BLOG_POSTS.map((post, idx) => (
            <TransitionLink
              key={post.slug}
              to={`/blog/${post.slug}`}
              data-stagger-item
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-ink/15 items-center hover:bg-surface/60 px-2 transition-colors"
            >
              <div className="md:col-span-3">
                <div data-img-reveal className="media-frame aspect-[16/10] w-full bg-surface">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
              <div className="md:col-span-2 text-[13px] text-mute tabular-nums">
                <span className="block text-[11px] uppercase tracking-[0.12em]">
                  0{idx + 1}
                </span>
                <span>{post.date}</span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-display text-2xl md:text-3xl font-normal leading-[1.15] group-hover:opacity-75 transition-opacity">
                  {post.title}
                </h2>
              </div>
              <div className="md:col-span-2 text-[14px] text-mute line-clamp-3">
                {post.paragraphs[0] || ""}
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <ArrowUpRight
                  className="h-5 w-5 text-mute group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>
    </main>
  );
}
