"use client";

import { useState, useMemo } from "react";
import { TradingLayout } from "@/components/layout";
import { useMarketData } from "@/hooks/use-market-data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  StatCard,
  TerminalPanel,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StatusBadge,
  PriceDisplay,
  MiniSparkline,
  generateSparklineData,
  MarketSummaryCard,
} from "@/components/trading/common";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Activity,
  Zap,
  BarChart3,
  Grid3X3,
  Clock,
  DollarSign,
  Layers,
} from "lucide-react";
import Link from "next/link";

export default function TradingPage() {
  const { bonds, lastUpdate } = useMarketData();
  const [quickOrderIsin, setQuickOrderIsin] = useState("");

  // Calculate market stats
  const marketSummary = useMemo(() => {
    const liveBonds = bonds.filter((b) => b.quote.status === "LIVE");
    const advancers = bonds.filter(
      (b) => b.quote.priceDirection === "up"
    ).length;
    const decliners = bonds.filter(
      (b) => b.quote.priceDirection === "down"
    ).length;
    const unchanged = bonds.filter(
      (b) => b.quote.priceDirection === "unchanged"
    ).length;
    const totalVolume = bonds.reduce(
      (sum, b) => sum + b.quote.bidSize + b.quote.askSize,
      0
    );
    const avgSpread = liveBonds.length
      ? liveBonds.reduce((sum, b) => sum + b.quote.spread, 0) / liveBonds.length
      : 0;

    return {
      totalVolume,
      advancers,
      decliners,
      unchanged,
      avgSpread,
      liveCount: liveBonds.length,
      totalBonds: bonds.length,
    };
  }, [bonds]);

  // Top movers with sparkline data
  const topMovers = useMemo(() => {
    return [...bonds]
      .sort(
        (a, b) => Math.abs(b.quote.priceChange) - Math.abs(a.quote.priceChange)
      )
      .slice(0, 6)
      .map((bond) => ({
        ...bond,
        sparklineData: generateSparklineData(20, 0.01),
      }));
  }, [bonds]);

  // Recent activity
  const recentActivity = bonds.slice(0, 8);

  // Sector breakdown
  const sectorData = useMemo(() => {
    const sectors: Record<string, { count: number; volume: number }> = {};
    bonds.forEach((bond) => {
      const sector = bond.sector || "Other";
      if (!sectors[sector]) {
        sectors[sector] = { count: 0, volume: 0 };
      }
      sectors[sector].count++;
      sectors[sector].volume += bond.quote.bidSize + bond.quote.askSize;
    });
    return Object.entries(sectors)
      .sort((a, b) => b[1].volume - a[1].volume)
      .slice(0, 5);
  }, [bonds]);

  return (
    <TradingLayout bondCount={bonds.length} lastUpdate={lastUpdate}>
      <div className="p-4 space-y-5 overflow-auto h-full">
        {/* Quick Order Entry - Premium Terminal Style */}
        <TerminalPanel title="Quick Order Entry">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1 max-w-sm">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary font-mono text-xs">
                ISIN:
              </div>
              <Input
                placeholder="US912810TM05"
                value={quickOrderIsin}
                onChange={(e) =>
                  setQuickOrderIsin(e.target.value.toUpperCase())
                }
                className="font-mono text-sm pl-14 h-10 bg-background/50 border-border/80 uppercase tracking-wider"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="buy" size="default" className="min-w-[100px]">
                BUY
              </Button>
              <Button variant="sell" size="default" className="min-w-[100px]">
                SELL
              </Button>
            </div>
            <div className="h-8 w-px bg-border/50" />
            <Button variant="outline" size="default">
              RFQ
            </Button>
            <Button variant="outline" size="default">
              Mid-Match
            </Button>
            <div className="flex-1" />
            <Link href="/matrix">
              <Button
                variant="default"
                size="lg"
                className="gap-2 min-w-[160px]"
              >
                <Grid3X3 className="h-4 w-4" />
                Open Matrix
                <kbd>M</kbd>
              </Button>
            </Link>
          </div>
        </TerminalPanel>

        {/* Stats Grid */}
        <div className="grid grid-cols-5 gap-4">
          <StatCard
            icon={Activity}
            label="Live Instruments"
            value={marketSummary.liveCount}
            trend="up"
            trendValue="+5 today"
            accentColor="buy"
          />

          <StatCard
            icon={BarChart3}
            label="Avg Spread"
            value={`${(marketSummary.avgSpread * 100).toFixed(1)}bp`}
            trend="down"
            trendValue="-2bp"
            accentColor="primary"
          />

          <StatCard
            icon={ArrowUpRight}
            label="Upticks"
            value={<span className="text-buy">{marketSummary.advancers}</span>}
            trend="up"
            trendValue={`${(
              (marketSummary.advancers / bonds.length) *
              100
            ).toFixed(0)}%`}
            accentColor="buy"
          />

          <StatCard
            icon={ArrowDownRight}
            label="Downticks"
            value={<span className="text-sell">{marketSummary.decliners}</span>}
            trend="down"
            trendValue={`${(
              (marketSummary.decliners / bonds.length) *
              100
            ).toFixed(0)}%`}
            accentColor="sell"
          />

          <StatCard
            icon={DollarSign}
            label="Total Liquidity"
            value={`$${(marketSummary.totalVolume / 1000000000).toFixed(1)}B`}
            trend="neutral"
            trendValue="Market depth"
            accentColor="primary"
          />
        </div>

        {/* Three Column Layout */}
        <div className="grid grid-cols-3 gap-5">
          {/* Top Movers with Sparklines */}
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Top Movers
              </CardTitle>
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Real-time
              </span>
            </CardHeader>
            <CardContent className="pt-0 px-3">
              <div className="space-y-0.5">
                {topMovers.map((bond, index) => (
                  <div
                    key={bond.id}
                    className="flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-accent/60 cursor-pointer transition-all duration-100 group"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold w-5 h-5 rounded flex items-center justify-center ${
                          index < 3
                            ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[13px] font-mono font-semibold group-hover:text-primary transition-colors">
                          {bond.isin}
                        </p>
                        <p className="text-[10px] text-muted-foreground truncate max-w-[100px]">
                          {bond.issuer}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MiniSparkline
                        data={bond.sparklineData}
                        color={
                          bond.quote.priceDirection === "up" ? "buy" : "sell"
                        }
                        width={50}
                        height={20}
                      />
                      <div className="text-right">
                        <PriceDisplay
                          price={bond.quote.midPrice}
                          change={bond.quote.priceChange}
                          direction={bond.quote.priceDirection}
                          showChange
                          size="sm"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Market Activity */}
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Market Activity
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-buy animate-pulse" />
                <span className="text-[10px] text-muted-foreground">
                  Live Feed
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0 px-3">
              <div className="space-y-0.5">
                {recentActivity.map((bond) => (
                  <div
                    key={bond.id}
                    className="flex items-center justify-between py-2.5 px-3 rounded-md hover:bg-accent/60 cursor-pointer transition-all duration-100 group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          bond.quote.status === "LIVE"
                            ? "bg-live shadow-[0_0_4px_var(--live)]"
                            : "bg-stale"
                        }`}
                      />
                      <p className="text-[13px] font-mono font-semibold group-hover:text-primary transition-colors">
                        {bond.isin}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[13px] tabular-nums font-medium">
                      <span className="px-2 py-0.5 rounded bg-buy/10 text-buy border border-buy/20">
                        {bond.quote.bid.toFixed(3)}
                      </span>
                      <span className="text-muted-foreground text-xs">/</span>
                      <span className="px-2 py-0.5 rounded bg-sell/10 text-sell border border-sell/20">
                        {bond.quote.ask.toFixed(3)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Market Summary + Sectors */}
          <div className="space-y-4">
            <MarketSummaryCard summary={marketSummary} />

            {/* Sector Breakdown */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  By Sector
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {sectorData.map(([sector, data]) => (
                    <div
                      key={sector}
                      className="flex items-center justify-between py-1.5"
                    >
                      <span className="text-xs text-muted-foreground">
                        {sector}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs tabular-nums font-medium">
                          {data.count}
                        </span>
                        <div className="w-16 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{
                              width: `${(data.count / bonds.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </TradingLayout>
  );
}
