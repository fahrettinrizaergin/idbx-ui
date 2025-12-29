"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { BondWithQuote } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Plus, X, TrendingUp, TrendingDown } from "lucide-react";

interface WatchlistProps {
  bonds: BondWithQuote[];
  watchlistIds: string[];
  onAddToWatchlist: (id: string) => void;
  onRemoveFromWatchlist: (id: string) => void;
  onBondSelect: (bond: BondWithQuote) => void;
  className?: string;
}

export function Watchlist({
  bonds,
  watchlistIds,
  onRemoveFromWatchlist,
  onBondSelect,
  className,
}: WatchlistProps) {
  const watchlistBonds = bonds.filter((b) => watchlistIds.includes(b.id));

  if (watchlistBonds.length === 0) {
    return (
      <Card className={cn("h-full", className)}>
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Star className="h-4 w-4 text-primary" />
            Watchlist
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center h-32 text-muted-foreground">
          <Star className="h-8 w-8 mb-2 opacity-30" />
          <span className="text-xs">No items in watchlist</span>
          <span className="text-[10px] mt-1">Press W to add selected bond</span>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Star className="h-4 w-4 text-primary fill-primary" />
            Watchlist
          </span>
          <span className="text-[10px] text-muted-foreground font-normal">
            {watchlistBonds.length} items
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 px-2 max-h-[300px] overflow-auto custom-scrollbar">
        <div className="space-y-0.5">
          {watchlistBonds.map((bond) => (
            <div
              key={bond.id}
              onClick={() => onBondSelect(bond)}
              className="flex items-center justify-between px-2 py-2 rounded hover:bg-accent/50 cursor-pointer group transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[12px] font-semibold">
                    {bond.isin}
                  </span>
                  {bond.quote.priceDirection === "up" && (
                    <TrendingUp className="h-3 w-3 text-buy" />
                  )}
                  {bond.quote.priceDirection === "down" && (
                    <TrendingDown className="h-3 w-3 text-sell" />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5 text-[10px]">
                  <span className="text-buy tabular-nums font-medium">
                    {bond.quote.bid.toFixed(3)}
                  </span>
                  <span className="text-muted-foreground">/</span>
                  <span className="text-sell tabular-nums font-medium">
                    {bond.quote.ask.toFixed(3)}
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFromWatchlist(bond.id);
                }}
                className="opacity-0 group-hover:opacity-100 h-6 w-6 text-muted-foreground hover:text-sell"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Watchlist toggle button for matrix rows
export function WatchlistButton({
  isInWatchlist,
  onToggle,
  className,
}: {
  isInWatchlist: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={cn(
        "p-1 rounded transition-colors",
        isInWatchlist
          ? "text-primary hover:text-primary/80"
          : "text-muted-foreground/30 hover:text-muted-foreground",
        className
      )}
    >
      <Star className={cn("h-3.5 w-3.5", isInWatchlist && "fill-primary")} />
    </button>
  );
}
