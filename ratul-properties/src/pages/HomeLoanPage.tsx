import { useMemo, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import { COMPANY, PARTNER_BANKS } from "../data/company";

export default function HomeLoanPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const [totalPrice, setTotalPrice] = useState(15000000);
  const [years, setYears] = useState(15);
  const [downPct, setDownPct] = useState(20);
  const [ratePct, setRatePct] = useState(9.5);

  const { loanAmount, monthlyEmi, totalPayable } = useMemo(() => {
    const down = (totalPrice * downPct) / 100;
    const principal = Math.max(0, totalPrice - down);
    const months = Math.max(1, years * 12);
    const r = ratePct / 100 / 12;
    if (r === 0) {
      return {
        loanAmount: principal,
        monthlyEmi: principal / months,
        totalPayable: principal,
      };
    }
    const factor = Math.pow(1 + r, months);
    const emi = (principal * r * factor) / (factor - 1);
    return {
      loanAmount: principal,
      monthlyEmi: emi,
      totalPayable: emi * months,
    };
  }, [totalPrice, years, downPct, ratePct]);

  const fmtBdt = (n: number) =>
    new Intl.NumberFormat("en-BD", {
      maximumFractionDigits: 0,
    }).format(Math.round(n));

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Financing &amp; Partner Banks
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Home Loan Calculator
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] text-mute">
          Estimate your monthly installment in BDT and connect directly with
          our corporate banking partners or the Ratul Properties loan hotline.
        </p>

        {/* Calculator */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 border border-ink/15">
          <div className="lg:col-span-7 p-6 md:p-10 space-y-6 border-b lg:border-b-0 lg:border-r border-ink/15">
            <div>
              <label
                htmlFor="loan-price"
                className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
              >
                Total Property Price (BDT)
              </label>
              <input
                id="loan-price"
                type="number"
                min={500000}
                step={100000}
                value={totalPrice}
                onChange={(e) => setTotalPrice(Number(e.target.value) || 0)}
                className="h-12 w-full border border-ink/25 bg-transparent px-4 text-[17px] tabular-nums"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="loan-years"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  Loan Period (Years)
                </label>
                <input
                  id="loan-years"
                  type="number"
                  min={1}
                  max={30}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value) || 1)}
                  className="h-12 w-full border border-ink/25 bg-transparent px-4 text-[17px] tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="loan-down"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  Down Payment (%)
                </label>
                <input
                  id="loan-down"
                  type="number"
                  min={0}
                  max={90}
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value) || 0)}
                  className="h-12 w-full border border-ink/25 bg-transparent px-4 text-[17px] tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="loan-rate"
                  className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-2"
                >
                  Interest Rate (%)
                </label>
                <input
                  id="loan-rate"
                  type="number"
                  min={1}
                  max={25}
                  step={0.25}
                  value={ratePct}
                  onChange={(e) => setRatePct(Number(e.target.value) || 0)}
                  className="h-12 w-full border border-ink/25 bg-transparent px-4 text-[17px] tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface p-6 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
                Estimated Monthly Installment
              </p>
              <p className="mt-2 font-display text-5xl md:text-6xl font-light tabular-nums">
                ৳ {fmtBdt(monthlyEmi)}
              </p>
              <p className="mt-1 text-[13px] text-mute">Per month</p>

              <div className="mt-8 border-t border-ink/15 pt-5 space-y-3 text-[15px]">
                <div className="flex justify-between">
                  <span className="text-mute">Total Loan Amount</span>
                  <span className="font-medium tabular-nums">
                    BDT {fmtBdt(loanAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mute">Total Repayment</span>
                  <span className="font-medium tabular-nums">
                    BDT {fmtBdt(totalPayable)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-ink/15">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                Home Loan Hotline
              </p>
              <a
                href={`tel:${COMPANY.hotline}`}
                className="mt-2 inline-flex items-center gap-2 font-display text-3xl tabular-nums hover:opacity-75"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>{COMPANY.hotline}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Partner Banks */}
        <div id="banks" className="mt-20">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            Corporate Banking Partners
          </p>
          <h2
            data-split
            className="mt-3 font-display text-statement font-light"
          >
            Direct Bank Contacts
          </h2>
          <p className="mt-3 text-[15px] text-mute max-w-2xl">
            To know about our home loan offers in detail, call our hotline{" "}
            <span className="text-ink font-medium">{COMPANY.hotline}</span> or
            speak directly with the concerned relationship officer at our
            partner banks:
          </p>

          <div className="mt-8 border-t border-ink/15">
            {PARTNER_BANKS.map((bank, i) => (
              <div
                key={bank.name}
                data-reveal
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-ink/15 items-center"
              >
                <span className="md:col-span-1 text-[13px] tabular-nums text-mute">
                  0{i + 1}
                </span>
                <h3 className="md:col-span-6 font-display text-2xl md:text-3xl font-normal">
                  {bank.name}
                </h3>
                <div className="md:col-span-5 flex flex-wrap gap-4 md:justify-end">
                  {bank.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph}`}
                      className="inline-flex items-center gap-2 border border-ink/25 px-4 py-2 text-[14px] tabular-nums hover:bg-ink hover:text-ground transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ph}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
