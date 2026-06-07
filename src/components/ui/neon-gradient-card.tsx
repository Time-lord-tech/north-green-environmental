import { cn } from "../../lib/utils";
import React from "react";

export const NeonGradientCard = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Fallback to simple glowing if no JS or simple rendering
  return (
    <div
      ref={containerRef}
      className={cn(
        "relative rounded-xl border border-emerald-900/10 p-8 shadow-sm transition-all duration-300 hover:shadow-[0_0_2rem_-0.5rem_#047857] hover:-translate-y-1 overflow-hidden bg-white group",
        className
      )}
      {...props}
    >
      {/* Animated gradient background border effect */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-emerald-100 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
