import { useRef } from "react";
import { amana } from "../data/amana";
import { useMotion } from "../motion/useMotion";

export default function ManagementPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
            Board &amp; Executive Leadership
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
            Directors Profile
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            A number of highly experienced professionals in Engineering &amp; Marketing who came
            together to form Amana Consortium Limited.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#f5f7f9] border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {amana.directors.map((dir, idx) => (
            <article
              key={dir.name}
              data-reveal
              className="bg-white border border-[#dde3ea] p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <span className="font-mono-spec text-xs text-[#dd1818]">0{idx + 1}</span>
                <h2 className="text-xl font-semibold">{dir.name}</h2>
                <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#46739c]">
                  {dir.role}
                </p>
              </div>
              <p className="text-sm text-[#4a5a6a] leading-relaxed pt-4 border-t border-[#dde3ea]">
                {dir.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Our Staff & Engineering Team */}
      <section className="py-20 bg-white border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Our Staff
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight">
              Engineering &amp; Operations Team
            </h2>
            <p className="text-sm text-[#4a5a6a]">{amana.staffIntro}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {amana.staff.map((member) => (
              <div
                key={member.name}
                data-reveal
                className="bg-[#f5f7f9] border border-[#dde3ea] overflow-hidden"
              >
                <div className="aspect-square bg-[#dde3ea] overflow-hidden" data-img-reveal>
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="text-base font-semibold">{member.name}</h3>
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.12em] text-[#46739c]">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Organogram & Associate Boards */}
      <section className="py-20 bg-[#f5f7f9]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
                Governance &amp; Structure
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">Company Organogram</h2>
              <p className="text-sm text-[#4a5a6a] leading-relaxed">
                Structured systems across HR, Finance, Planning, Engineering, and Marketing
                alongside our associate engineering boards.
              </p>
              <div className="space-y-4 pt-2">
                {amana.associateBoards.map((board) => (
                  <div key={board.entity} className="bg-white border border-[#dde3ea] p-5 space-y-2">
                    <h3 className="text-sm font-semibold text-[#132538]">{board.entity}</h3>
                    <ul className="space-y-1 text-xs text-[#4a5a6a]">
                      {board.members.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#dde3ea] p-4" data-img-reveal>
              <img
                src={amana.assets.organogram}
                alt="Amana Consortium Company Organogram"
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
