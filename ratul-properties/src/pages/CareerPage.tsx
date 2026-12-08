import { useRef, useState } from "react";
import { useMotion } from "../motion/useMotion";
import { COMPANY } from "../data/company";

export default function CareerPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[900px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Careers at {COMPANY.shortName}
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Send Us Your CV
        </h1>
        <p className="mt-4 text-[17px] text-mute">
          Join our property consultancy, legal, and client advisory teams at
          Rupayan Center, Mohakhali C/A, Dhaka.
        </p>

        {submitted ? (
          <div className="mt-10 border border-ink/20 bg-surface p-8">
            <h2 className="font-display text-3xl font-light">
              Application Prepared
            </h2>
            <p className="mt-2 text-[15px] text-mute">
              Thank you, {fullName}. Since this static frontend does not upload
              files to a backend server, please email your PDF CV{fileName ? ` (${fileName})` : ""} directly to{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-ink underline">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 border border-ink/15 bg-surface p-6 md:p-10 space-y-5"
          >
            <div>
              <label
                htmlFor="cv-name"
                className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
              >
                Your Full Name *
              </label>
              <input
                id="cv-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cv-email"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="cv-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                />
              </div>
              <div>
                <label
                  htmlFor="cv-phone"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                >
                  Your Phone No *
                </label>
                <input
                  id="cv-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="cv-file"
                className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
              >
                Your CV in PDF Format
              </label>
              <input
                id="cv-file"
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) =>
                  setFileName(e.target.files?.[0]?.name || "")
                }
                className="w-full border border-ink/25 bg-ground p-3 text-[14px]"
              />
            </div>
            <button
              type="submit"
              className="btn h-12 px-8 bg-ink text-ground text-[14px] font-medium hover:bg-ink/90"
            >
              Upload CV
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
