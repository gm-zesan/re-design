import { useRef } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#1a1816] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#0f2118] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#e7b848]">
            Single Branch · Dhanmondi 1205
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            Location &amp; Contact
          </h1>
          <p className="text-base text-white/80">{wokingStreet.location.address}</p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#f4f5f6]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 bg-white border border-[#e2e4e7] p-8 space-y-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#b8441e] shrink-0 mt-0.5" />
              <div>
                <p className="font-mono-spec text-xs uppercase text-[#b8441e]">Address</p>
                <p className="text-sm text-[#1a1816] leading-relaxed mt-1">
                  {wokingStreet.location.address}
                </p>
                <p className="text-xs text-[#5a554f] mt-1">
                  {wokingStreet.location.landmark} · Plus Code: {wokingStreet.location.plusCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#b8441e] shrink-0 mt-0.5" />
              <div>
                <p className="font-mono-spec text-xs uppercase text-[#b8441e]">Phone</p>
                <a
                  href={wokingStreet.location.phoneHref}
                  className="text-sm font-mono-spec hover:text-[#b8441e] mt-1 block"
                >
                  {wokingStreet.location.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#b8441e] shrink-0 mt-0.5" />
              <div>
                <p className="font-mono-spec text-xs uppercase text-[#b8441e]">Email</p>
                <a
                  href={`mailto:${wokingStreet.location.email}`}
                  className="text-sm font-mono-spec hover:text-[#b8441e] mt-1 block"
                >
                  {wokingStreet.location.email}
                </a>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#e2e4e7]">
              <p className="font-mono-spec text-xs uppercase text-[#b8441e] flex items-center gap-2">
                <Clock className="w-4 h-4" /> Opening Hours
              </p>
              {wokingStreet.hours.map((h) => (
                <div key={h.days} className="flex justify-between text-xs">
                  <span className="text-[#5a554f]">{h.days}</span>
                  <span className="font-mono-spec">{h.time}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={wokingStreet.links.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a1816] hover:text-[#b8441e]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={wokingStreet.links.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a1816] hover:text-[#b8441e]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={wokingStreet.links.foodpandaDelivery}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#b8441e]"
              >
                <span>Foodpanda</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/11] border border-[#e2e4e7] bg-white overflow-hidden">
            <iframe
              title="Woking Street Google Map"
              src={wokingStreet.location.mapEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
