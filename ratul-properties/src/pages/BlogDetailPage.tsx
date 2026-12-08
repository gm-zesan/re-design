import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import { BLOG_POSTS } from "../data/blogs";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const [imgErr, setImgErr] = useState(false);
  const post = BLOG_POSTS.find((b) => b.slug === slug);

  useMotion(rootRef, [slug]);

  if (!post) {
    return (
      <main className="mx-auto max-w-[1500px] px-6 md:px-12 pt-36 pb-24">
        <h1 className="font-display text-title font-light">
          Article Not Found
        </h1>
        <TransitionLink
          to="/blog"
          className="btn mt-6 inline-flex h-11 items-center gap-2 border border-ink px-5 text-[14px]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Journal</span>
        </TransitionLink>
      </main>
    );
  }

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <article className="mx-auto max-w-[900px] px-6 md:px-12">
        <TransitionLink
          to="/blog"
          className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.12em] text-mute hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Journal</span>
        </TransitionLink>

        <p className="mt-8 text-[12px] uppercase tracking-[0.14em] text-mute">
          Real Estate Industry · {post.date} · By Ratul Properties Ltd.
        </p>
        <h1
          data-split
          className="mt-3 font-display text-title font-light leading-[1.05]"
        >
          {post.title}
        </h1>

        {post.image && !imgErr && (
          <div data-img-reveal className="mt-10 aspect-[16/9] w-full bg-surface">
            <img
              src={post.image}
              alt={post.title}
              onError={() => setImgErr(true)}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="mt-12 space-y-6 text-[17px] leading-[1.75] text-ink/90">
          {post.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
