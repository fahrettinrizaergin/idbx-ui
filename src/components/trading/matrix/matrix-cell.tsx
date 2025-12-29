"use client";

import { cn } from "@/lib/utils";
import { BondWithQuote } from "@/types";
import { PriceIndicator } from "./price-indicator";
import { memo } from "react";

export type MatrixColumnType =
  | "isin"
  | "name"
  | "coupon"
  | "maturity"
  | "bid"
  | "ask"
  | "spread"
  | "size10m"
  | "size50m"
  | "size100m"
  | "status";

interface MatrixCellProps {
  bond: BondWithQuote;
  column: MatrixColumnType;
  isSelected: boolean;
  isFocused: boolean;
  onClick: () => void;
  onDoubleClick: () => void;
}

export const MatrixCell = memo(function MatrixCell({
  bond,
  column,
  isSelected,
  isFocused,
  onClick,
  onDoubleClick,
}: MatrixCellProps) {
  const renderContent = () => {
    switch (column) {
      case "isin":
        return (
          <span className="font-mono text-[13px] font-medium text-foreground tracking-wide">
            {bond.isin}
          </span>
        );

      case "name":
        return (
          <span
            className="text-[13px] text-muted-foreground truncate max-w-[180px] block"
            title={bond.name}
          >
            {bond.name}
          </span>
        );

      case "coupon":
        return (
          <span className="tabular-nums text-[13px] font-medium text-foreground">
            {bond.coupon.toFixed(3)}%
          </span>
        );

      case "maturity":
        return (
          <span className="tabular-nums text-[13px] text-muted-foreground">
            {new Date(bond.maturity).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
        );

      case "bid":
        return (
          <div className="flex items-center justify-end gap-1 tabular-nums">
            <span
              className={cn(
                "text-[13px] font-bold px-2 py-0.5 rounded",
                "bg-buy/10 text-buy border border-buy/20",
                "hover:bg-buy/20 transition-colors cursor-pointer"
              )}
            >
              {bond.quote.bid.toFixed(3)}
            </span>
            <PriceIndicator direction={bond.quote.priceDirection} />
          </div>
        );

      case "ask":
        return (
          <div className="flex items-center justify-end gap-1 tabular-nums">
            <span
              className={cn(
                "text-[13px] font-bold px-2 py-0.5 rounded",
                "bg-sell/10 text-sell border border-sell/20",
                "hover:bg-sell/20 transition-colors cursor-pointer"
              )}
            >
              {bond.quote.ask.toFixed(3)}
            </span>
            <PriceIndicator direction={bond.quote.priceDirection} />
          </div>
        );

      case "spread":
        return (
          <span className="tabular-nums text-[13px] text-muted-foreground font-medium">
            {(bond.quote.spread * 100).toFixed(1)}
            <span className="text-[10px] ml-0.5 opacity-60">bp</span>
          </span>
        );

      case "size10m":
        return (
          <div className="flex flex-col items-end tabular-nums text-[11px] leading-tight">
            <span className="text-buy/80">
              {bond.sizeBuckets[0]?.bid?.toFixed(2)}
            </span>
            <span className="text-sell/80">
              {bond.sizeBuckets[0]?.ask?.toFixed(2)}
            </span>
          </div>
        );

      case "size50m":
        return (
          <div className="flex flex-col items-end tabular-nums text-[11px] leading-tight">
            <span className="text-buy/80">
              {bond.sizeBuckets[1]?.bid?.toFixed(2)}
            </span>
            <span className="text-sell/80">
              {bond.sizeBuckets[1]?.ask?.toFixed(2)}
            </span>
          </div>
        );

      case "size100m":
        return (
          <div className="flex flex-col items-end tabular-nums text-[11px] leading-tight">
            <span className="text-buy/80">
              {bond.sizeBuckets[2]?.bid?.toFixed(2)}
            </span>
            <span className="text-sell/80">
              {bond.sizeBuckets[2]?.ask?.toFixed(2)}
            </span>
          </div>
        );

      case "status":
        return (
          <div className="flex items-center justify-center gap-1.5">
            <span
              className={cn(
                "w-2 h-2 rounded-full",
                bond.quote.status === "LIVE" &&
                  "bg-live shadow-[0_0_6px_rgba(0,210,106,0.5)]",
                bond.quote.status === "STALE" &&
                  "bg-stale shadow-[0_0_6px_rgba(255,149,0,0.5)]",
                bond.quote.status === "INDICATIVE" &&
                  "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.5)]"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-bold uppercase tracking-wider",
                bond.quote.status === "LIVE" && "text-live",
                bond.quote.status === "STALE" && "text-stale",
                bond.quote.status === "INDICATIVE" && "text-blue-400"
              )}
            >
              {bond.quote.status}
            </span>
          </div>
        );

      default:
        return null;
    }
  };

  const alignmentClasses: Record<MatrixColumnType, string> = {
    isin: "justify-start",
    name: "justify-start",
    coupon: "justify-end",
    maturity: "justify-end",
    bid: "justify-end",
    ask: "justify-end",
    spread: "justify-end",
    size10m: "justify-end",
    size50m: "justify-end",
    size100m: "justify-end",
    status: "justify-center",
  };

  return (
    <div
      role="gridcell"
      tabIndex={isFocused ? 0 : -1}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      className={cn(
        "px-3 py-2 h-10 flex items-center border-r border-border/10 cursor-pointer transition-all duration-75",
        alignmentClasses[column],
        column === "isin" && "sticky left-0 z-10 bg-[#08080a]",
        isFocused &&
          "bg-primary/15 shadow-[inset_0_0_0_2px_rgba(245,158,11,0.5)]",
        !isFocused &&
          (column === "bid" || column === "ask") &&
          "hover:bg-white/5"
      )}
    >
      {renderContent()}
    </div>
  );
});
