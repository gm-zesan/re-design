interface BrandMarkProps {
  tone?: "light" | "dark";
}

export default function BrandMark({ tone = "dark" }: BrandMarkProps) {
  const strokePrimary = tone === "light" ? "#FFFFFF" : "#000000";
  const strokeAccent = tone === "light" ? "#DCB060" : "#C83E07";

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Architectural isometric structural frame */}
      <path
        d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z"
        stroke={strokePrimary}
        strokeWidth="1.35"
      />
      {/* Interlocking structural S-beam */}
      <path
        d="M26 13.5H15.5L13 16V20H24.5L27 22.5V26.5H14"
        stroke={strokeAccent}
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Vertical structural axis */}
      <path
        d="M20 9.5V13.5M20 26.5V30.5"
        stroke={strokePrimary}
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}
