interface BrandLogoProps {
  variant?: "light" | "dark";
  showText?: boolean;
  size?: number;
}

export function BrandLogo({
  variant = "light",
  showText = true,
  size = 40,
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const topGradId = isDark ? "mlaNewTopDark" : "mlaNewTopLight";
  const swoopGradId = isDark ? "mlaNewSwoopDark" : "mlaNewSwoopLight";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={topGradId} x1="10" y1="16" x2="46" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? "#98E8DE" : "#542177"} />
            <stop offset="100%" stopColor={isDark ? "#D552A3" : "#8E1EA2"} />
          </linearGradient>
          <linearGradient id={swoopGradId} x1="12" y1="44" x2="54" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isDark ? "#8E1EA2" : "#542177"} />
            <stop offset="60%" stopColor={isDark ? "#D552A3" : "#8E1EA2"} />
            <stop offset="100%" stopColor={isDark ? "#98E8DE" : "#D552A3"} />
          </linearGradient>
        </defs>

        {/* Bottom-right gear silhouette */}
        <path
          d="M21 49.5L23.5 52.8L27.5 50.8C29.4 51.5 31.4 51.8 33.4 51.7L35.2 55.5H40.2L41.4 51.4C43.2 50.7 44.9 49.7 46.4 48.5L50.1 50.3L53.2 46.7L50.5 43.3C51.4 41.6 52 39.8 52.3 37.9L56 36.6V32.5L51.5 32.8C44 41.5 32.5 46.8 21 49.5Z"
          fill={isDark ? "#73628A" : "#9E93AD"}
        />

        {/* Upper-left gear crown */}
        <path
          d="M11 33.5L15.2 31.8C15.6 29.8 16.3 27.9 17.4 26.2L15 22.5L18.6 18.8L22.4 21.1C24.2 19.9 26.2 19.1 28.3 18.7L29.6 14.5H34.8L36 18.8C38.1 19.3 40.1 20.2 41.8 21.5L45.3 19.2L47.2 21.4C39.2 31.5 26 36.2 11.5 35.8L11 33.5Z"
          fill={`url(#${topGradId})`}
        />

        {/* Sweeping Ribbon 1 (top) -> Node 1 */}
        <path
          d="M9.5 34.5C18.5 42.5 36.5 38.5 47.5 14.5"
          stroke={`url(#${swoopGradId})`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle
          cx="48.5"
          cy="12"
          r="3.4"
          fill={isDark ? "#1F142B" : "#FFFFFF"}
          stroke={isDark ? "#98E8DE" : "#D552A3"}
          strokeWidth="2.4"
        />

        {/* Sweeping Ribbon 2 (middle) -> Node 2 */}
        <path
          d="M12.5 41.5C23.5 47.5 41.5 42.5 52 21.5"
          stroke={`url(#${swoopGradId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle
          cx="53.2"
          cy="19"
          r="3.2"
          fill={isDark ? "#1F142B" : "#FFFFFF"}
          stroke={isDark ? "#98E8DE" : "#8E1EA2"}
          strokeWidth="2.3"
        />

        {/* Sweeping Ribbon 3 (lower) -> Node 3 */}
        <path
          d="M17.5 47.5C29 51 46 46 56 29.5"
          stroke={`url(#${swoopGradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle
          cx="57.2"
          cy="27"
          r="3"
          fill={isDark ? "#1F142B" : "#FFFFFF"}
          stroke={isDark ? "#D552A3" : "#D552A3"}
          strokeWidth="2.2"
        />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-sm font-bold tracking-wide sm:text-base ${
              isDark ? "text-white" : "text-[#542177]"
            }`}
          >
            MODERN LAB
          </span>
          <span
            className={`mt-0.5 text-[10px] font-semibold tracking-[0.18em] ${
              isDark ? "text-[#98E8DE]" : "text-[#D552A3]"
            }`}
          >
            OF AUTOMATION
          </span>
        </span>
      )}
    </span>
  );
}
