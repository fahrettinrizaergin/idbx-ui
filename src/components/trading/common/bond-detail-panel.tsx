"use client";

import { cn } from "@/lib/utils";
import { BondWithQuote } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  X,
  TrendingUp,
  TrendingDown,
  ExternalLink,
  Copy,
  Bell,
} from "lucide-react";
import { format } from "date-fns";

interface BondDetailPanelProps {
  bond: BondWithQuote | null;
  onClose: () => void;
  onBuy: (bond: BondWithQuote) => void;
  onSell: (bond: BondWithQuote) => void;
  onRFQ: (bond: BondWithQuote) => void;
  className?: string;
}

export function BondDetailPanel({
  bond,
  onClose,
  onBuy,
  onSell,
  onRFQ,
  className,
}: BondDetailPanelProps) {
  if (!bond) {
    return (
      <Card
        className={cn("h-full flex items-center justify-center", className)}
      >
        <div className="text-center text-muted-foreground">
          <span className="text-sm">Select a bond to view details</span>
        </div>
      </Card>
    );
  }

  const copyIsin = () => {
    navigator.clipboard.writeText(bond.isin);
  };

  return (
    <Card className={cn("h-full flex flex-col", className)}>
      <CardHeader className="pb-2 flex flex-row items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-mono">{bond.isin}</CardTitle>
            <button
              onClick={copyIsin}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Copy className="h-3 w-3" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[200px]">
            {bond.name}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" className="h-6 w-6">
            <Bell className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-0 space-y-4 overflow-auto custom-scrollbar">
        {/* Price Section */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-buy/5 border border-buy/20">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
              Bid
            </div>
            <div className="flex items-center gap-1">
              <span className="text-lg font-bold text-buy tabular-nums">
                {bond.quote.bid.toFixed(3)}
              </span>
              {bond.quote.priceDirection === "up" && (
                <TrendingUp className="h-4 w-4 text-buy" />
              )}
              {bond.quote.priceDirection === "down" && (
                <TrendingDown className="h-4 w-4 text-sell" />
              )}
            </div>
            <div className="text-[10px] text-muted-foreground mt-1">
              Size: {(bond.quote.bidSize / 1000000).toFixed(0)}MM
            </div>
          </div>

          <div className="p-3 rounded-lg bg-sell/5 border border-sell/20">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
              Ask
            </div>
            <div className="flex items-center gap-1">
              <span className="text-lg font-bold text-sell tabular-nums">
                {bond.quote.ask.toFixed(3)}
              </span>
            </div>
            <div className="text-[10px] text-muted-foreground mt-1">
              Size: {(bond.quote.askSize / 1000000).toFixed(0)}MM
            </div>
          </div>
        </div>

        {/* Spread & Mid */}
        <div className="flex items-center justify-between py-2 px-3 rounded bg-muted/30">
          <div>
            <div className="text-[10px] text-muted-foreground">Spread</div>
            <div className="text-sm font-bold tabular-nums">
              {(bond.quote.spread * 100).toFixed(1)} bp
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-muted-foreground">Mid Price</div>
            <div className="text-sm font-bold tabular-nums">
              {bond.quote.midPrice.toFixed(3)}
            </div>
          </div>
        </div>

        <Separator className="bg-border/30" />

        {/* Bond Details */}
        <div className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Bond Details
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <div className="text-muted-foreground">Issuer</div>
            <div className="text-right font-medium">{bond.issuer}</div>

            <div className="text-muted-foreground">Coupon</div>
            <div className="text-right font-medium tabular-nums">
              {bond.coupon.toFixed(3)}%
            </div>

            <div className="text-muted-foreground">Maturity</div>
            <div className="text-right font-medium">
              {format(new Date(bond.maturity), "MMM d, yyyy")}
            </div>

            <div className="text-muted-foreground">Currency</div>
            <div className="text-right font-medium">{bond.currency}</div>

            <div className="text-muted-foreground">Sector</div>
            <div className="text-right font-medium">{bond.sector}</div>

            <div className="text-muted-foreground">Rating</div>
            <div className="text-right font-medium">{bond.rating}</div>
          </div>
        </div>

        <Separator className="bg-border/30" />

        {/* Size Buckets */}
        <div className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Size Tiers
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            {bond.sizeBuckets.map((bucket, i) => (
              <div key={i} className="p-2 rounded bg-muted/30 text-center">
                <div className="text-[10px] text-muted-foreground mb-1">
                  {bucket.size / 1000000}MM
                </div>
                <div className="space-y-0.5">
                  <div className="text-buy tabular-nums">
                    {bucket.bid?.toFixed(2)}
                  </div>
                  <div className="text-sell tabular-nums">
                    {bucket.ask?.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="buy"
              onClick={() => onBuy(bond)}
              className="w-full"
            >
              BUY
            </Button>
            <Button
              variant="sell"
              onClick={() => onSell(bond)}
              className="w-full"
            >
              SELL
            </Button>
          </div>
          <Button
            variant="outline"
            onClick={() => onRFQ(bond)}
            className="w-full"
          >
            Request for Quote
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
