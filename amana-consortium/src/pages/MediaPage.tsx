import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { amana } from "../data/amana";
import { useMotion } from "../motion/useMotion";

export default function MediaPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
            Media Corner &amp; Dispatches
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
            Engineering &amp; Power Plant Milestones
          </h1>
        </div>
      </section>

      <section className="py-20 bg-[#f5f7f9]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {amana.mediaPosts.map((post) => (
            <article
              key={post.id}
              data-reveal
              className="bg-white border border-[#dde3ea] p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono-spec text-[#4a5a6a]">
                  <span className="text-[#dd1818]">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-xl font-semibold leading-snug">{post.title}</h2>
                <ul className="space-y-2 text-sm text-[#4a5a6a] leading-relaxed">
                  {post.highlights.map((h) => (
                    <li key={h} className="pb-2 border-b border-[#dde3ea] last:border-b-0">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#132538] hover:text-[#dd1818]"
              >
                <span>View Archive</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white border-t border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Corporate &amp; Property Inquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 bg-[#f5f7f9] border border-[#dde3ea] space-y-2">
              <h3 className="text-base font-semibold">When was Amana Consortium Ltd. established?</h3>
              <p className="text-sm text-[#4a5a6a] leading-relaxed">
                Amana Consortium Limited is a sister concern of Amana Group, incorporated under the
                Companies Act 1994 and established in 2018.
              </p>
            </div>
            <div className="p-7 bg-[#f5f7f9] border border-[#dde3ea] space-y-2">
              <h3 className="text-base font-semibold">What sectors does the company operate in?</h3>
              <p className="text-sm text-[#4a5a6a] leading-relaxed">
                Residential apartments, duplexes, condominiums, hospitality, 15-storied commercial
                EPC, power plant &amp; fuel storage EPC, stone &amp; building material supply, and LPG
                operations.
              </p>
            </div>
            <div className="p-7 bg-[#f5f7f9] border border-[#dde3ea] space-y-2">
              <h3 className="text-base font-semibold">Where are your Dhaka offices located?</h3>
              <p className="text-sm text-[#4a5a6a] leading-relaxed">
                Corporate Office: House # 495 (2nd Floor), Road # 32, Mohakhali DOHS, Dhaka 1212.
                Head Office: Plot # 06, Road # 7D, Sector # 09, Uttara, Dhaka 1230.
              </p>
            </div>
            <div className="p-7 bg-[#f5f7f9] border border-[#dde3ea] space-y-2">
              <h3 className="text-base font-semibold">What are your working hours and hotline?</h3>
              <p className="text-sm text-[#4a5a6a] leading-relaxed">
                Our offices are open Saturday to Thursday from 10:00 to 18:00. Hotline: +880
                1844494466.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
