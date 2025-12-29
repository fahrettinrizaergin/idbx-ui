"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
  BarChart3,
  Activity,
  PieChart,
} from "lucide-react";

interface MarketSummary {
  totalVolume: number;
  advancers: number;
  decliners: number;
  unchanged: number;
  avgSpread: number;
  liveCount: number;
  totalBonds: number;
}

interface MarketSummaryCardProps {
  summary: MarketSummary;
  className?: string;
}

export function MarketSummaryCard({
  summary,
  className,
}: MarketSummaryCardProps) {
  const advancerPercent = (summary.advancers / summary.totalBonds) * 100;
  const declinerPercent = (summary.decliners / summary.totalBonds) * 100;
  const unchangedPercent = (summary.unchanged / summary.totalBonds) * 100;

  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          <PieChart className="h-4 w-4 text-primary" />
          Market Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {/* Breadth Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-buy font-medium">{summary.advancers} ▲</span>
            <span className="text-muted-foreground">{summary.unchanged} —</span>
            <span className="text-sell font-medium">{summary.decliners} ▼</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden flex bg-muted/30">
            <div
              className="bg-buy transition-all duration-500"
              style={{ width: `${advancerPercent}%` }}
            />
            <div
              className="bg-muted-foreground/30 transition-all duration-500"
              style={{ width: `${unchangedPercent}%` }}
            />
            <div
              className="bg-sell transition-all duration-500"
              style={{ width: `${declinerPercent}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 rounded-lg bg-muted/20">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <DollarSign className="h-3 w-3" />
              <span className="text-[10px] uppercase">Volume</span>
            </div>
            <div className="text-sm font-bold tabular-nums">
              ${(summary.totalVolume / 1e9).toFixed(2)}B
            </div>
          </div>

          <div className="p-2 rounded-lg bg-muted/20">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <BarChart3 className="h-3 w-3" />
              <span className="text-[10px] uppercase">Avg Spread</span>
            </div>
            <div className="text-sm font-bold tabular-nums">
              {(summary.avgSpread * 100).toFixed(1)}
              <span className="text-[10px] text-muted-foreground ml-0.5">
                bp
              </span>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-muted/20">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Activity className="h-3 w-3" />
              <span className="text-[10px] uppercase">Live</span>
            </div>
            <div className="text-sm font-bold tabular-nums text-buy">
              {summary.liveCount}
              <span className="text-[10px] text-muted-foreground ml-1">
                / {summary.totalBonds}
              </span>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-muted/20">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <TrendingUp className="h-3 w-3" />
              <span className="text-[10px] uppercase">A/D Ratio</span>
            </div>
            <div
              className={cn(
                "text-sm font-bold tabular-nums",
                summary.advancers > summary.decliners ? "text-buy" : "text-sell"
              )}
            >
              {(summary.advancers / Math.max(summary.decliners, 1)).toFixed(2)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
