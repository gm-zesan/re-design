import { useRef } from "react";
import { useMotion } from "../motion/useMotion";
import { COMPANY, PRIVACY_SECTIONS } from "../data/company";

interface Props {
  kind: "privacy" | "cookie" | "terms";
}

export default function LegalPage({ kind }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef, [kind]);

  const title =
    kind === "privacy"
      ? "Privacy Policy"
      : kind === "cookie"
      ? "Cookie Policy"
      : "Terms & Conditions";

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[900px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Legal · {COMPANY.name}
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          {title}
        </h1>

        <div className="mt-12 border-t border-ink/15 pt-10 space-y-8">
          {kind === "privacy" &&
            PRIVACY_SECTIONS.map((sec) => (
              <div key={sec.title}>
                <h2 className="font-display text-2xl font-normal">
                  {sec.title}
                </h2>
                <p className="mt-2 text-[16px] leading-[1.7] text-ink/85">
                  {sec.body}
                </p>
              </div>
            ))}

          {kind === "cookie" && (
            <p className="text-[17px] leading-[1.7] text-ink/90">
              We use cookies to measure the effectiveness of our campaigns and
              to analyze our website traffic to provide you with better services
              and browsing experience. By clicking “I Accept” on our banner, you
              consent to the use of cookies unless you have disabled them.
            </p>
          )}

          {kind === "terms" && (
            <div className="border border-ink/15 bg-surface p-8">
              <p className="font-display text-2xl font-normal">Updating...</p>
              <p className="mt-3 text-[15px] text-mute">
                The original Ratul Properties Limited Terms &amp; Conditions
                page currently displays “Updating…”. For legal or transaction
                terms, please contact{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-ink underline"
                >
                  {COMPANY.email}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
