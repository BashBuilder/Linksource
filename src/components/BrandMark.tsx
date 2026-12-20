import Link from "next/link";

interface BrandMarkProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export function BrandMark({ variant = "light", showTagline = false }: BrandMarkProps) {
  const isDark = variant === "dark";
  const strokePrimary = isDark ? "#FFFFFF" : "#0F223D";
  const strokeSecondary = isDark ? "#9A7B4F" : "#9A7B4F";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3.5 focus-visible:outline-offset-4"
      aria-label="LinkSource Consultants — Home"
    >
      {/* Architectural bridge-span & link emblem honoring LinkSource heritage */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="36"
          height="36"
          rx="2"
          stroke={isDark ? "rgba(255,255,255,0.22)" : "#DDD8CE"}
          strokeWidth="1.25"
        />
        {/* Bridge piers */}
        <line x1="11" y1="10" x2="11" y2="29" stroke={strokePrimary} strokeWidth="2" />
        <line x1="27" y1="10" x2="27" y2="29" stroke={strokePrimary} strokeWidth="2" />
        {/* Suspension span */}
        <path
          d="M5 23C10 23 13 13 19 13C25 13 28 23 33 23"
          stroke={strokeSecondary}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Deck line */}
        <line x1="5" y1="25" x2="33" y2="25" stroke={strokePrimary} strokeWidth="1.75" />
        {/* Heritage crimson focal node */}
        <circle cx="19" cy="13" r="2.75" fill="#8C1D2C" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.25rem] font-medium tracking-[-0.015em] transition-[color] duration-150 ${
            isDark ? "text-white" : "text-navy-900 group-hover:text-navy-800"
          }`}
        >
          LinkSource
        </span>
        <span
          className={`mt-1 text-[0.72rem] font-semibold tracking-[0.14em] uppercase ${
            isDark ? "text-[#C9B493]" : "text-bronze-dark"
          }`}
        >
          Consultants
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-xs ${
              isDark ? "text-white/70" : "text-ink-muted"
            }`}
          >
            Convenience. Trust. Security
          </span>
        )}
      </span>
    </Link>
  );
}
