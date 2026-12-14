interface WokingStreetLogoProps {
  className?: string;
}

export default function WokingStreetLogo({ className = "h-10" }: WokingStreetLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-label="Woking Street"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="30" fill="#B8441E" />
        <path d="M18 35C18 42.5 24.3 47 32 47C39.7 47 46 42.5 46 35H18Z" fill="#E7B848" />
        <path d="M46 35L54 31" stroke="#E7B848" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M26 28C26 24 29 22 28 17M32 27C32 22 36 20 34 15M38 28C38 24 41 22 40 18"
          stroke="#E7B848"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-[-0.02em] text-[19px] sm:text-[21px] text-[#1a1816]">
          Woking <span className="text-[#b8441e]">Street</span>
        </span>
        <span className="font-mono-spec text-[9px] tracking-[0.2em] text-[#5a554f] uppercase mt-1">
          Dhanmondi · Dhaka
        </span>
      </div>
    </div>
  );
}
