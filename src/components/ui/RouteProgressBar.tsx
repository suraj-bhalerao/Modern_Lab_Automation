"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function RouteProgressBar() {
  const pathname = usePathname();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => setAnimating(false), 420);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!animating) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] overflow-hidden bg-transparent"
    >
      <div
        key={pathname}
        className="h-full w-full origin-left animate-[routeProgress_420ms_cubic-bezier(0.16,1,0.3,1)_forwards]"
        style={{
          background: "linear-gradient(90deg, #98E8DE 0%, #D552A3 60%, #8E1EA2 100%)",
        }}
      />
    </div>
  );
}
