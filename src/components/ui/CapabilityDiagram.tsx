import type { Capability } from "@/data/capabilities";

interface CapabilityDiagramProps {
  type: Capability["visualType"];
  className?: string;
}

export function CapabilityDiagram({ type, className = "" }: CapabilityDiagramProps) {
  return (
    <svg
      viewBox="0 0 280 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="110"
        rx="6"
        fill="#F3EFF7"
        stroke="#E2D9EB"
        strokeWidth="1"
      />
      {type === "python" && (
        <g>
          <rect x="28" y="26" width="66" height="60" rx="4" fill="#FFFFFF" stroke="#E2D9EB" />
          <path d="M40 42 H74 M40 52 H66 M40 62 H80 M40 72 H58" stroke="#542177" strokeWidth="2" strokeLinecap="round" />
          <path d="M94 56 H124" stroke="#8E1EA2" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="144" cy="56" r="18" fill="#FFFFFF" stroke="#8E1EA2" strokeWidth="1.5" />
          <path d="M139 50 L151 56 L139 62 Z" fill="#8E1EA2" />
          <path d="M162 56 H194" stroke="#8E1EA2" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="194" y="30" width="58" height="52" rx="4" fill="#FFFFFF" stroke="#98E8DE" strokeWidth="1.5" />
          <path d="M204 44 H242 M204 56 H242 M204 68 H242" stroke="#542177" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {type === "testing" && (
        <g>
          {/* Browser window under test */}
          <rect x="26" y="22" width="112" height="68" rx="4" fill="#FFFFFF" stroke="#E2D9EB" />
          <path d="M26 36 H138" stroke="#E2D9EB" />
          <circle cx="36" cy="29" r="2.5" fill="#D552A3" />
          <circle cx="45" cy="29" r="2.5" fill="#8E1EA2" />
          <circle cx="54" cy="29" r="2.5" fill="#98E8DE" />
          <rect x="36" y="44" width="42" height="36" rx="2" fill="#F3EFF7" />
          <rect x="86" y="44" width="42" height="15" rx="2" fill="#F2E8F8" />
          <rect x="86" y="64" width="42" height="16" rx="2" fill="#E8FAF7" />
          {/* Test runner link */}
          <path d="M138 56 H178" stroke="#8E1EA2" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Pytest / TestNG Assertion Checklist */}
          <rect x="178" y="24" width="76" height="64" rx="4" fill="#FFFFFF" stroke="#542177" strokeWidth="1.5" />
          <circle cx="194" cy="40" r="5" fill="#98E8DE" />
          <path d="M191.5 40 L193.5 42 L197 38" stroke="#1F142B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M205 40 H242" stroke="#542177" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="194" cy="56" r="5" fill="#98E8DE" />
          <path d="M191.5 56 L193.5 58 L197 54" stroke="#1F142B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M205 56 H236" stroke="#8E1EA2" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="194" cy="72" r="5" fill="#98E8DE" />
          <path d="M191.5 72 L193.5 74 L197 70" stroke="#1F142B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M205 72 H242" stroke="#D552A3" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {type === "data" && (
        <g>
          <rect x="26" y="30" width="44" height="52" rx="4" fill="#FFFFFF" stroke="#E2D9EB" />
          <path d="M34 44 H62 M34 54 H62 M34 64 H62" stroke="#5B4B6B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M70 56 H102" stroke="#8E1EA2" strokeWidth="1.5" />
          <polygon points="102,36 162,36 150,76 114,76" fill="#FFFFFF" stroke="#542177" strokeWidth="1.5" />
          <path d="M156 56 H192" stroke="#8E1EA2" strokeWidth="1.5" />
          <rect x="192" y="26" width="60" height="60" rx="4" fill="#FFFFFF" stroke="#98E8DE" strokeWidth="1.5" />
          <path d="M204 70 L214 54 L226 60 L240 40" stroke="#542177" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="240" cy="40" r="3" fill="#D552A3" />
        </g>
      )}
      {type === "scraping" && (
        <g>
          <circle cx="54" cy="56" r="22" fill="#FFFFFF" stroke="#E2D9EB" strokeWidth="1.5" />
          <ellipse cx="54" cy="56" rx="9" ry="22" stroke="#8E1EA2" strokeOpacity="0.5" />
          <path d="M32 56 H76" stroke="#8E1EA2" strokeOpacity="0.5" />
          <path d="M76 56 H118" stroke="#542177" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="118" y="38" width="44" height="36" rx="4" fill="#FFFFFF" stroke="#8E1EA2" strokeWidth="1.5" />
          <path d="M128 50 H152 M128 62 H146" stroke="#D552A3" strokeWidth="2" strokeLinecap="round" />
          <path d="M162 56 H196" stroke="#542177" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="196" y="28" width="56" height="56" rx="4" fill="#FFFFFF" stroke="#98E8DE" strokeWidth="1.5" />
          <path d="M204 42 H244 M204 54 H244 M204 66 H244 M222 34 V78" stroke="#5B4B6B" strokeOpacity="0.45" />
        </g>
      )}
      {type === "ai" && (
        <g>
          <rect x="28" y="30" width="48" height="52" rx="4" fill="#FFFFFF" stroke="#E2D9EB" />
          <path d="M38 46 H66 M38 56 H60 M38 66 H66" stroke="#5B4B6B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M76 56 H114" stroke="#8E1EA2" strokeWidth="1.5" />
          <circle cx="140" cy="56" r="24" fill="#FFFFFF" stroke="#542177" strokeWidth="1.5" />
          <circle cx="131" cy="49" r="3" fill="#542177" />
          <circle cx="149" cy="49" r="3" fill="#D552A3" />
          <circle cx="140" cy="65" r="3" fill="#8E1EA2" />
          <path d="M131 49 L149 49 L140 65 Z" stroke="#E2D9EB" />
          <path d="M164 56 H202" stroke="#8E1EA2" strokeWidth="1.5" />
          <rect x="202" y="34" width="50" height="44" rx="4" fill="#FFFFFF" stroke="#98E8DE" strokeWidth="1.5" />
          <path d="M215 56 L223 64 L239 46" stroke="#542177" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
