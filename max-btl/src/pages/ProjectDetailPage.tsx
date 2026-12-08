import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, Check, ExternalLink, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { getProjectBySlug, projects } from "../data/projects";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import { scrollToTarget } from "../motion/SmoothScroll";
import SafeImage from "../components/SafeImage";
import ProjectCard from "../components/ProjectCard";
import TransitionLink from "../components/TransitionLink";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);

  const project = getProjectBySlug(slug);
  const similar = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string>(
    project.units[0]?.label ?? "General Inquiry"
  );
  const [contactPref, setContactPref] = useState<"WhatsApp" | "Call">("WhatsApp");
  const [submitted, setSubmitted] = useState(false);

  useMotion(rootRef, [project.slug]);

  useEffect(() => {
    setSelectedUnit(project.units[0]?.label ?? "General Inquiry");
    setSubmitted(false);
    setLightboxIdx(null);
  }, [project.slug, project.units]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % project.gallery.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + project.gallery.length) % project.gallery.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, project.gallery.length]);

  const handleInquireUnit = (unitLabel: string) => {
    setSelectedUnit(unitLabel);
    scrollToTarget("#enquire");
  };

  const specs = [
    { label: t("Land Area", "জমির পরিমাণ"), value: project.landArea },
    { label: t("Structure", "ভবনের উচ্চতা"), value: project.floors },
    { label: t("Unit Sizes", "ইউনিটের আয়তন"), value: project.unitSizeRange },
    { label: t("Parking", "পার্কিং"), value: project.parking },
    { label: t("Facing", "মুখ"), value: project.facing },
    { label: t("Handover", "হস্তান্তর"), value: project.handover },
  ];

  const jumpLinks = [
    { href: "#overview", label: t("Overview", "সারসংক্ষেপ") },
    { href: "#facts", label: t("Key Facts", "মূল তথ্য") },
    { href: "#availability", label: t("Availability", "ইউনিট তালিকা") },
    { href: "#floor-plan", label: t("Floor Plans", "ফ্লোর প্ল্যান") },
    { href: "#location", label: t("Location", "অবস্থান") },
    { href: "#enquire", label: t("Enquire", "যোগাযোগ") },
  ];

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px] pb-20 lg:pb-0">
      {/* 1. Detail Hero */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-12 lg:pt-16 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-mute">
          <TransitionLink to="/projects" className="hover:text-ink transition-colors">
            {t("Projects", "প্রকল্পসমূহ")}
          </TransitionLink>
          <span aria-hidden="true">/</span>
          <span>{project.area}</span>
          <span aria-hidden="true">/</span>
          <span className="text-accent-ink font-medium">
            {project.soldOut
              ? t("Sold Out", "বিক্রিত")
              : project.status === "completed"
              ? t("Completed", "সমাপ্ত")
              : t("Ongoing", "চলমান")}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1
              data-split
              className="font-display text-title font-light tracking-[-0.03em] text-ink"
            >
              {t(project.name, project.nameBn)}
            </h1>
            <p data-reveal className="mt-4 text-lead text-mute max-w-2xl">
              {t(project.location, project.locationBn)}
            </p>
          </div>
          <div data-reveal className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => scrollToTarget("#enquire")}
              className="btn h-12 px-6 bg-accent text-[#101113] text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-accent/90"
            >
              <span>{t("Book a Private Viewing", "প্রাইভেট ভিউয়িং বুক করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={company.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn h-12 px-5 border border-[var(--line)] text-ink text-[14px] font-medium inline-flex items-center gap-2 hover:border-ink"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Hero Frame */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div data-img-reveal className="aspect-[16/9] lg:aspect-[21/9] w-full bg-surface">
          <SafeImage
            src={project.heroImage}
            alt={`${project.name} exterior`}
            fallbackLabel={project.name}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Spec Strip */}
      <section className="border-y border-[var(--line)] mt-8 bg-surface/50">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {specs.map((item) => (
            <div key={item.label} className="py-5 px-3 lg:px-5">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">{item.label}</p>
              <p className="mt-1.5 text-[16px] lg:text-[18px] font-medium text-ink tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sticky Jump Nav */}
      <nav
        aria-label="Project sections"
        className="sticky top-[72px] z-30 bg-ground/95 backdrop-blur-sm border-b border-[var(--line)]"
      >
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 flex items-center gap-6 overflow-x-auto h-13">
          {jumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(link.href);
              }}
              className="text-[13px] uppercase tracking-[0.1em] text-mute hover:text-ink whitespace-nowrap py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 4. Overview + Photo Mosaic */}
      <section id="overview" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Architectural Overview", "স্থাপত্যিক বিবরণ")}
            </p>
            <h2 className="font-display text-4xl font-light tracking-[-0.02em] text-ink">
              {t(project.type, project.typeBn)}
            </h2>
            <p className="text-[17px] text-mute leading-relaxed">
              {t(project.summary, project.summaryBn)}
            </p>
            {project.architect && (
              <div className="pt-4 border-t border-[var(--line)]">
                <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                  {t("Lead Architect", "প্রধান স্থপতি")}
                </p>
                <p className="mt-1 text-lg text-ink">{project.architect}</p>
              </div>
            )}
            {project.vrUrl && (
              <a
                href={project.vrUrl}
                target="_blank"
                rel="noreferrer"
                className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
              >
                <span>{t("Open 360° Virtual Tour", "৩৬০° ভার্চুয়াল ট্যুর দেখুন")}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              {project.gallery.slice(0, 4).map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className={`group relative overflow-hidden bg-surface text-left focus-visible:outline-2 ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${project.name} view ${i + 1}`}
                    fallbackLabel={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="sr-only">Open image {i + 1} in gallery</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Facts Hairline Table */}
      <section id="facts" className="bg-surface py-section border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Specification Sheet", "প্রকল্পের বিবরণী")}
            </p>
            <h2 className="mt-3 font-display text-4xl font-light tracking-[-0.02em]">
              {t("Key Facts", "মূল তথ্য")}
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {[
              [t("Project Name", "প্রকল্পের নাম"), t(project.name, project.nameBn)],
              [t("Address", "ঠিকানা"), t(project.location, project.locationBn)],
              [t("Land Area", "জমির পরিমাণ"), project.landArea],
              [t("Number of Floors", "তলার সংখ্যা"), project.floors],
              [t("Total Units", "মোট ইউনিট"), project.totalUnits],
              [t("Front Road", "সম্মুখ সড়ক"), project.frontRoad],
              [t("Orientation", "মুখ"), project.facing],
              [t("Parking", "পার্কিং"), project.parking],
              ...(project.approval
                ? [[t("Regulatory Approval", "অনুমোদন"), project.approval]]
                : []),
              [t("Developer", "ডেভেলপার"), company.name],
            ].map(([k, v]) => (
              <div key={k} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[13px] uppercase tracking-[0.1em] text-mute">{k}</span>
                <span className="text-[16px] text-ink font-medium tabular-nums sm:text-right">
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Availability as UI */}
      <section id="availability" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Unit Schedule", "ইউনিট ও আয়তন তালিকা")}
            </p>
            <h2 className="mt-2 font-display text-4xl font-light tracking-[-0.02em]">
              {t("Residences & Availability", "রেসিডেন্স ও প্রাপ্যতা")}
            </h2>
          </div>
          <p className="text-[15px] text-mute">
            {t(
              "Select any unit type below to pre-fill your private viewing request.",
              "নিচের যেকোনো ইউনিট নির্বাচন করে সরাসরি পরামর্শের জন্য অনুরোধ পাঠান।"
            )}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)] text-[12px] uppercase tracking-[0.12em] text-mute">
                <th className="py-4 pr-4 font-medium">{t("Unit Type", "ইউনিট ধরন")}</th>
                <th className="py-4 px-4 font-medium">{t("Size", "আয়তন")}</th>
                <th className="py-4 px-4 font-medium">{t("Configuration", "বিন্যাস")}</th>
                <th className="py-4 px-4 font-medium">{t("Orientation", "মুখ")}</th>
                <th className="py-4 px-4 font-medium">{t("Status", "অবস্থা")}</th>
                <th className="py-4 pl-4 text-right font-medium">{t("Action", "পদক্ষেপ")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-[15px]">
              {project.units.map((u) => (
                <tr key={u.id} className="hover:bg-surface/60 transition-colors">
                  <td className="py-5 pr-4">
                    <span className="block font-medium text-ink">{t(u.label, u.labelBn)}</span>
                    <span className="block text-[13px] text-mute">{u.floorNote}</span>
                  </td>
                  <td className="py-5 px-4 tabular-nums font-medium">{u.sizeSqft}</td>
                  <td className="py-5 px-4 text-mute">{u.bedsBaths}</td>
                  <td className="py-5 px-4 text-mute">{u.facing}</td>
                  <td className="py-5 px-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 text-[12px] uppercase tracking-[0.1em] border ${
                        u.status === "Available"
                          ? "border-ink text-ink"
                          : u.status === "Limited"
                          ? "border-accent-ink text-accent-ink"
                          : "border-[var(--line)] text-mute"
                      }`}
                    >
                      {t(u.status, u.statusBn)}
                    </span>
                  </td>
                  <td className="py-5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleInquireUnit(u.label)}
                      className="btn h-10 px-4 border border-[var(--line)] hover:bg-ink hover:text-ground text-[13px] font-medium"
                    >
                      {t("Inquire", "জিজ্ঞাসা")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Inline Floor Plans */}
      {project.floorPlans.length > 0 && (
        <section id="floor-plan" className="bg-surface py-section border-y border-[var(--line)]">
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            <div className="mb-10">
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
                {t("Architectural Drawings", "স্থাপত্যিক নকশা")}
              </p>
              <h2 className="mt-2 font-display text-4xl font-light tracking-[-0.02em]">
                {t("Floor Plans", "ফ্লোর প্ল্যান")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.floorPlans.map((plan, idx) => (
                <div key={plan} className="bg-ground border border-[var(--line)] p-4">
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <SafeImage
                      src={plan}
                      alt={`${project.name} floor plan ${idx + 1}`}
                      fallbackLabel={`${project.name} — Plan ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-3 text-[13px] uppercase tracking-[0.1em] text-mute">
                    {t(`Typical Plan Plate 0${idx + 1}`, `ফ্লোর প্ল্যান ০${idx + 1}`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Location & Landmarks */}
      <section id="location" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Neighbourhood Context", "পার্শ্ববর্তী অবস্থান")}
            </p>
            <h2 className="font-display text-4xl font-light tracking-[-0.02em]">
              {project.area}
            </h2>
            <p className="text-[16px] text-mute leading-relaxed">
              {t(project.location, project.locationBn)}
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(project.location)}`}
              target="_blank"
              rel="noreferrer"
              className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{t("Open in Google Maps", "গুগল ম্যাপে দেখুন")}</span>
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {project.landmarks.map((lm, idx) => (
              <div key={lm} className="py-4 flex items-center justify-between text-[16px]">
                <span className="text-ink">{lm}</span>
                <span className="font-mono text-[12px] text-mute tabular-nums">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Named Advisor + Short Enquiry Form */}
      <section id="enquire" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Private Advisory", "প্রাইভেট উপদেষ্টা")}
            </p>
            <h2 className="font-display text-4xl font-light tracking-[-0.02em]">
              {t(`Visit ${project.name}`, `${project.nameBn} পরিদর্শন করুন`)}
            </h2>
            <div className="border border-[var(--line)] p-6 space-y-3 bg-surface/50">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                {t(company.advisor.role, company.advisor.roleBn)}
              </p>
              <p className="font-display text-2xl text-ink">
                {t(company.advisor.name, company.advisor.nameBn)}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={company.contact.phoneHref}
                  className="btn h-11 px-4 bg-ink text-ground inline-flex items-center gap-2 text-[14px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">{company.contact.phoneDisplay}</span>
                </a>
                <a
                  href={company.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn h-11 px-4 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] hover:border-ink"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 text-ink font-medium">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Viewing request received", "আপনার অনুরোধ গৃহীত হয়েছে")}</span>
                </div>
                <p className="text-mute text-[16px]">
                  {t(
                    `Our advisory desk will contact you via ${contactPref} regarding ${project.name} (${selectedUnit}).`,
                    `আমাদের উপদেষ্টা ডেস্ক শীঘ্রই ${project.nameBn} সম্পর্কে আপনার সাথে যোগাযোগ করবে।`
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn h-10 px-4 border border-[var(--line)] text-sm"
                >
                  {t("Send another inquiry", "আরেকটি জিজ্ঞাসা পাঠান")}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div>
                  <label htmlFor="inq-name" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Full Name", "পূর্ণ নাম")} *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ")} *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email (Optional)", "ইমেইল (ঐচ্ছিক)")}
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    autoComplete="email"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-unit" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Unit Interest", "আগ্রহের ইউনিট")}
                  </label>
                  <select
                    id="inq-unit"
                    value={selectedUnit}
                    onChange={(e) => setSelectedUnit(e.target.value)}
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[16px]"
                  >
                    {project.units.map((u) => (
                      <option key={u.id} value={u.label}>
                        {u.label} ({u.sizeSqft})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Preferred Contact Method", "যোগাযোগের মাধ্যম")}
                  </span>
                  <div className="flex gap-3">
                    {(["WhatsApp", "Call"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactPref(method)}
                        className={`h-11 px-5 border text-[14px] font-medium transition-colors ${
                          contactPref === method
                            ? "bg-ink text-ground border-ink"
                            : "border-[var(--line)] text-ink"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inq-msg" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Message", "বার্তা")}
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={3}
                    className="w-full p-4 border border-[var(--line)] bg-ground text-ink text-[16px]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-accent text-[#101113] text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-accent/90"
                  >
                    <span>{t("Request Private Viewing", "ভিউয়িং অনুরোধ পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. Similar Projects */}
      <section className="bg-surface py-section border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <h2 className="font-display text-4xl font-light tracking-[-0.02em] mb-10">
            {t("Similar Landmarks", "অনুরূপ প্রকল্পসমূহ")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom CTA Bar (<= 64px) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden h-16 bg-ground border-t border-[var(--line)] px-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => scrollToTarget("#enquire")}
          className="flex-1 h-12 bg-accent text-[#101113] text-[14px] font-semibold"
        >
          {t("Book a Viewing", "ভিউয়িং বুক করুন")}
        </button>
        <a
          href={company.contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="h-12 px-4 border border-[var(--line)] inline-flex items-center justify-center gap-2 text-[14px] font-medium"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project Gallery Lightbox"
          className="fixed inset-0 z-[110] bg-ink/95 text-ground flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-[13px] uppercase tracking-[0.12em] tabular-nums">
              {project.name} — {lightboxIdx + 1} / {project.gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery"
              className="h-11 w-11 inline-flex items-center justify-center border border-white/25 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center py-6">
            <SafeImage
              src={project.gallery[lightboxIdx]}
              alt={`${project.name} gallery ${lightboxIdx + 1}`}
              fallbackLabel={project.name}
              className="max-h-[75vh] max-w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) =>
                  i === null ? 0 : (i - 1 + project.gallery.length) % project.gallery.length
                )
              }
              className="h-11 px-5 border border-white/25 text-sm hover:bg-white/10"
            >
              {t("Previous", "পূর্ববর্তী")}
            </button>
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((i) => (i === null ? 0 : (i + 1) % project.gallery.length))
              }
              className="h-11 px-5 border border-white/25 text-sm hover:bg-white/10"
            >
              {t("Next", "পরবর্তী")}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
