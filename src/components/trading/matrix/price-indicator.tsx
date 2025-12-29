"use client";

import { cn } from "@/lib/utils";

interface PriceIndicatorProps {
  direction: "up" | "down" | "unchanged";
  size?: "sm" | "md";
  className?: string;
}

export function PriceIndicator({
  direction,
  size = "sm",
  className,
}: PriceIndicatorProps) {
  if (direction === "unchanged") {
    return null;
  }

  const sizeClasses = {
    sm: "text-[9px]",
    md: "text-[11px]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-bold animate-pulse",
        direction === "up" ? "text-buy" : "text-sell",
        sizeClasses[size],
        className
      )}
      style={{
        textShadow:
          direction === "up"
            ? "0 0 8px rgba(0, 210, 106, 0.6)"
            : "0 0 8px rgba(255, 59, 92, 0.6)",
      }}
    >
      {direction === "up" ? "▲" : "▼"}
    </span>
  );
}
