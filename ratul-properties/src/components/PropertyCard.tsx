import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import type { PropertyItem } from "../data/properties";

interface Props {
  property: PropertyItem;
  aspect?: "portrait" | "landscape";
}

export default function PropertyCard({ property, aspect = "landscape" }: Props) {
  const [imgError, setImgError] = useState(false);
  const cover = property.images[0];

  const isSoldOut =
    property.title.toLowerCase().includes("sold out") ||
    property.description.toLowerCase().includes("sold out");

  return (
    <TransitionLink
      to={`/properties/${property.id}`}
      className="group block border-b border-ink/15 pb-6"
    >
      <div
        data-img-reveal
        className={`media-frame relative w-full bg-surface ${
          aspect === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
        }`}
      >
        {cover && !imgError ? (
          <img
            src={cover}
            alt={property.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="media-inner relative flex h-full w-full flex-col items-center justify-center bg-surface text-ink px-6">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 250"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
              preserveAspectRatio="xMidYMid slice"
            >
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <rect x="40" y="30" width="320" height="190" />
                <line x1="200" y1="30" x2="200" y2="220" />
                <line x1="40" y1="125" x2="360" y2="125" />
                {property.category === "Commercial" && (
                  <rect x="130" y="55" width="140" height="140" />
                )}
                {property.category === "Land" && (
                  <circle cx="200" cy="125" r="70" />
                )}
              </g>
            </svg>
            <span className="relative z-10 text-[11px] uppercase tracking-[0.16em] text-mute">
              {property.category} · {property.location}
            </span>
            <span className="relative z-10 mt-1.5 font-display text-2xl font-normal text-ink">
              {property.sqft && property.sqft !== "0"
                ? `${property.sqft} sq ft`
                : property.type}
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="bg-ground/95 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-ink">
            {property.purpose || "For Sale"}
          </span>
          {isSoldOut ? (
            <span className="bg-accent px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-ground">
              Sold Out
            </span>
          ) : property.completion ? (
            <span className="bg-ground/95 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-ink">
              {property.completion}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
            {property.location} · {property.type}
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal leading-[1.15] text-ink group-hover:opacity-75 transition-opacity">
            {property.title}
          </h3>
        </div>
        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-ink/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          aria-hidden="true"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px] text-mute tabular-nums">
        {property.sqft && property.sqft !== "0" && (
          <span>{property.sqft} sq ft</span>
        )}
        {property.beds !== null && <span>{property.beds} Beds</span>}
        {property.baths !== null && <span>{property.baths} Baths</span>}
        <span className="text-ink font-medium ml-auto">{property.price}</span>
      </div>
    </TransitionLink>
  );
}
