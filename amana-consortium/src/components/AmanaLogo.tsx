interface AmanaLogoProps {
  className?: string;
}

export default function AmanaLogo({ className = "h-10" }: AmanaLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-label="Amana Consortium Ltd."
    >
      <svg
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <polygon points="32,2 62,55 2,55" fill="#132538" />
        <polygon points="32,14 49,46 15,46" fill="#46739C" />
        <path
          d="M23.5 42L30 25H34L40.5 42H36.6L35.3 38.4H28.7L27.4 42H23.5ZM29.8 35.2H34.2L32 29.3L29.8 35.2Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[-0.02em] text-[15px] sm:text-[17px] text-[#132538] uppercase">
          Amana <span className="font-semibold text-[#46739C]">Consortium</span>
        </span>
        <span className="font-mono-spec text-[9px] sm:text-[10px] tracking-[0.22em] text-[#4a5a6a] uppercase mt-1">
          Limited · Est. 2018
        </span>
      </div>
    </div>
  );
}
