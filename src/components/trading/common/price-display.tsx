"use client";

import { cn } from "@/lib/utils";
import { PriceIndicator } from "../matrix/price-indicator";

interface PriceDisplayProps {
  price: number;
  change?: number;
  direction?: "up" | "down" | "unchanged";
  type?: "bid" | "ask" | "mid" | "neutral";
  size?: "sm" | "md" | "lg";
  showChange?: boolean;
  className?: string;
}

export function PriceDisplay({
  price,
  change,
  direction = "unchanged",
  type = "neutral",
  size = "md",
  showChange = false,
  className,
}: PriceDisplayProps) {
  const typeStyles = {
    bid: "text-buy",
    ask: "text-sell",
    mid: "text-foreground",
    neutral: "text-foreground",
  };

  const sizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg font-semibold",
  };

  return (
    <div className={cn("flex items-center gap-1 tabular-nums", className)}>
      <span className={cn(typeStyles[type], sizeStyles[size])}>
        {price.toFixed(3)}
      </span>
      {direction !== "unchanged" && <PriceIndicator direction={direction} />}
      {showChange && change !== undefined && change !== 0 && (
        <span className={cn("text-xs", change > 0 ? "text-buy" : "text-sell")}>
          ({change > 0 ? "+" : ""}
          {change.toFixed(3)})
        </span>
      )}
    </div>
  );
}
