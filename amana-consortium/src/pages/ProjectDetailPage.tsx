import { useRef } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { projects } from "../data/projects";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const project = projects.find((p) => p.slug === slug) || projects[0];

  useMotion(rootRef, [project.slug]);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-14 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-6">
          <TransitionLink
            to="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/75 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </TransitionLink>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
                {project.division} · {project.status}
              </p>
              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
                {project.name}
              </h1>
              <p className="text-sm text-white/80 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#dd1818]" />
                <span>{project.location}</span>
              </p>
            </div>

            <TransitionLink
              to="/contact"
              className="h-[46px] px-7 rounded-[99px] bg-[#dd1818] hover:bg-[#b81212] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Inquire About This Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/10] bg-[#f5f7f9] border border-[#dde3ea]" data-img-reveal>
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            </div>

            {project.gallery.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {project.gallery.slice(1).map((imgUrl, idx) => (
                  <div
                    key={imgUrl}
                    className="aspect-[4/3] bg-[#f5f7f9] border border-[#dde3ea] overflow-hidden"
                    data-img-reveal
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.name} view ${idx + 2}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#f5f7f9] border border-[#dde3ea] p-8 space-y-6">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
                Technical &amp; Project Specifications
              </p>
              <dl className="divide-y divide-[#dde3ea] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4a5a6a]">Project Type</dt>
                  <dd className="font-semibold text-right">{project.type}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4a5a6a]">Area / Capacity</dt>
                  <dd className="font-mono-spec font-medium text-right">{project.areaOrSize}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4a5a6a]">Location</dt>
                  <dd className="font-semibold text-right">{project.location}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4a5a6a]">Client / Concern</dt>
                  <dd className="font-semibold text-right">{project.client}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#4a5a6a]">Status</dt>
                  <dd className="font-mono-spec text-[#dd1818] font-medium text-right">
                    {project.status}
                  </dd>
                </div>
              </dl>

              <p className="text-sm text-[#4a5a6a] leading-relaxed pt-2">{project.summary}</p>

              <div className="pt-4 border-t border-[#dde3ea] flex items-center justify-between">
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#132538] hover:text-[#dd1818]"
                >
                  <span>Original Record</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <TransitionLink
                  to="/contact"
                  className="text-xs uppercase tracking-[0.14em] font-semibold text-[#dd1818]"
                >
                  Request Brochure →
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
