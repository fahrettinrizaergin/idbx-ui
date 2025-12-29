"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { BondWithQuote } from "@/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MarketTickerProps {
  bonds: BondWithQuote[];
  className?: string;
}

export function MarketTicker({ bonds, className }: MarketTickerProps) {
  const [offset, setOffset] = useState(0);

  // Get top movers for ticker
  const tickerItems = [...bonds]
    .filter((b) => b.quote.priceDirection !== "unchanged")
    .sort(
      (a, b) => Math.abs(b.quote.priceChange) - Math.abs(a.quote.priceChange)
    )
    .slice(0, 20);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % (tickerItems.length * 200));
    }, 50);
    return () => clearInterval(interval);
  }, [tickerItems.length]);

  if (tickerItems.length === 0) return null;

  return (
    <div
      className={cn(
        "h-7 bg-gradient-to-r from-[#0a0a0c] via-[#0c0c0f] to-[#0a0a0c] border-b border-border/30 overflow-hidden relative",
        className
      )}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0a0a0c] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0a0a0c] to-transparent z-10" />

      <div
        className="flex items-center h-full whitespace-nowrap transition-transform"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {/* Duplicate items for seamless loop */}
        {[...tickerItems, ...tickerItems].map((bond, index) => (
          <div
            key={`${bond.id}-${index}`}
            className="flex items-center gap-3 px-4 border-r border-border/20"
          >
            <span className="font-mono text-[11px] font-semibold text-foreground">
              {bond.isin.slice(-6)}
            </span>
            <span className="tabular-nums text-[11px] font-medium text-muted-foreground">
              {bond.quote.midPrice.toFixed(2)}
            </span>
            <div
              className={cn(
                "flex items-center gap-0.5 text-[10px] font-bold",
                bond.quote.priceDirection === "up" ? "text-buy" : "text-sell"
              )}
            >
              {bond.quote.priceDirection === "up" ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>
                {bond.quote.priceChange >= 0 ? "+" : ""}
                {bond.quote.priceChange.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
