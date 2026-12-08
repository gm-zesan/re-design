import { useRef, useState } from "react";
import { useMotion } from "../motion/useMotion";
import { COMPANY } from "../data/company";

const ROLES = ["Owner", "Manager", "Guard", "Representative"] as const;
const PURPOSES = ["Sell", "Exchange"] as const;
const TYPES = [
  "Apartment",
  "Flat",
  "House",
  "Plot",
  "Duplex",
  "Building",
  "Room",
  "Tower",
  "Land",
  "Office",
  "Shop",
];

export default function ListPropertyPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const [role, setRole] = useState<string>("Owner");
  const [purpose, setPurpose] = useState<string>("Sell");
  const [propType, setPropType] = useState<string>("Apartment");
  const [city, setCity] = useState<string>("Dhaka");
  const [subLocation, setSubLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1100px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Property Owners &amp; Representatives
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          List Your Property
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] text-mute">
          {COMPANY.heroSubtitle} Submit your property details to sell or
          exchange through Ratul Properties Limited.
        </p>

        {submitted ? (
          <div className="mt-12 border border-ink/20 bg-surface p-8 md:p-10">
            <h2 className="font-display text-3xl font-light">
              Listing Request Prepared
            </h2>
            <p className="mt-3 text-[16px] text-mute max-w-xl">
              Role: <strong className="text-ink">{role}</strong> · Purpose:{" "}
              <strong className="text-ink">{purpose}</strong> · Type:{" "}
              <strong className="text-ink">{propType}</strong> · Location:{" "}
              <strong className="text-ink">
                {subLocation || city}, {city}
              </strong>
              . Since this static redesign has no live backend, please call{" "}
              <a
                href={`tel:${COMPANY.phones[1]}`}
                className="text-ink underline tabular-nums"
              >
                {COMPANY.phones[1]}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-ink underline">
                {COMPANY.email}
              </a>{" "}
              to complete verification.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-12 border border-ink/15 bg-surface p-6 md:p-10 space-y-8"
          >
            <div>
              <span className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-3">
                User Role
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`h-11 border text-[14px] font-medium transition-colors ${
                      role === r
                        ? "border-ink bg-ink text-ground"
                        : "border-ink/25 bg-ground text-ink"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-3">
                  Purpose
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {PURPOSES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPurpose(p)}
                      className={`h-11 border text-[14px] font-medium transition-colors ${
                        purpose === p
                          ? "border-ink bg-ink text-ground"
                          : "border-ink/25 bg-ground text-ink"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="lp-type"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-3"
                >
                  Property Type
                </label>
                <select
                  id="lp-type"
                  value={propType}
                  onChange={(e) => setPropType(e.target.value)}
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label
                  htmlFor="lp-city"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  City
                </label>
                <select
                  id="lp-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                >
                  <option value="Dhaka">Dhaka</option>
                  <option value="Chattogram">Chattogram</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="lp-sub"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  Sub Location
                </label>
                <input
                  id="lp-sub"
                  type="text"
                  value={subLocation}
                  onChange={(e) => setSubLocation(e.target.value)}
                  placeholder="e.g. Gulshan 2, Uttara Sector 3"
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                />
              </div>
              <div>
                <label
                  htmlFor="lp-phone"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  Contact Phone *
                </label>
                <input
                  id="lp-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880..."
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn h-12 px-8 bg-ink text-ground text-[14px] font-medium hover:bg-ink/90"
            >
              Submit Property
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
