import { useRef } from "react";
import { company } from "../data/company";
import { useMotion } from "../motion/useMotion";

interface LegalPageProps {
  mode: "terms" | "privacy";
}

export default function LegalPage({ mode }: LegalPageProps) {
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope, [mode]);

  const isTerms = mode === "terms";

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4">
            Saad Realtors · Legal
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04]">
            {isTerms ? "Terms and Conditions" : "Privacy Policy"}
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-10 space-y-6 text-base text-[var(--ink-muted)] leading-relaxed">
          {isTerms ? (
            <>
              <p>
                Property listings, rental rates, floor areas, and availability displayed on
                Saad Realtors are subject to verification and prior lease or sale at the time
                of formal inquiry.
              </p>
              <p>
                For binding lease agreements, commercial fit-out terms, or property acquisition
                documentation, please consult our advisory desk at{" "}
                <strong>{company.contact.address}</strong> or call{" "}
                <strong>{company.contact.phoneDisplay}</strong>.
              </p>
            </>
          ) : (
            <>
              <p>
                Saad Realtors collects contact details submitted through inquiry forms solely to
                schedule property viewings, provide availability updates, and respond to
                commercial or residential advisory requests.
              </p>
              <p>
                To update or remove your inquiry information, please write to{" "}
                <strong>{company.contact.email}</strong>.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
