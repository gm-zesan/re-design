interface PrimeRoseLogoProps {
  className?: string;
}

export default function PrimeRoseLogo({ className = "h-10" }: PrimeRoseLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-label="Prime Rose Real Estate Ltd."
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="30" stroke="#142A4F" strokeWidth="2.5" fill="none" />
        <rect x="20" y="14" width="9" height="28" fill="#142A4F" />
        <rect x="33" y="20" width="9" height="22" fill="#142A4F" opacity="0.78" />
        <path
          d="M20 44C23.5 39.5 28.2 38 32 38C35.8 38 40.5 39.5 44 44C40.2 48.5 36.2 51 32 51C27.8 51 23.8 48.5 20 44Z"
          fill="#9E1B32"
        />
        <circle cx="32" cy="43.5" r="3.2" fill="#FFFFFF" />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[-0.01em] text-[18px] sm:text-[20px] text-[#142A4F]">
          Prime <span className="text-[#9E1B32]">Rose</span>
        </span>
        <span className="font-mono-spec text-[9px] tracking-[0.2em] text-[#4e5d73] uppercase mt-1">
          Real Estate Ltd.
        </span>
      </div>
    </div>
  );
}
