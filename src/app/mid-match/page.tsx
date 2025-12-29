"use client";

import { useState } from "react";
import { TradingLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMarketData } from "@/hooks/use-market-data";
import { Crosshair, Search, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function MidMatchPage() {
  const { bonds } = useMarketData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBond, setSelectedBond] = useState<string | null>(null);
  const [quantity, setQuantity] = useState("10000000");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");

  // Mock mid-match requests
  const [requests] = useState([
    {
      id: "mm-001",
      isin: "US912810TM05",
      side: "BUY",
      quantity: 25000000,
      status: "SEARCHING",
      createdAt: new Date(),
    },
    {
      id: "mm-002",
      isin: "US91282CJK72",
      side: "SELL",
      quantity: 15000000,
      status: "MATCHED",
      matchedAt: new Date(),
      matchPrice: 99.125,
    },
    {
      id: "mm-003",
      isin: "US037833DV77",
      side: "BUY",
      quantity: 50000000,
      status: "NO_MATCH",
      createdAt: new Date(Date.now() - 3600000),
    },
  ]);

  const filteredBonds = searchQuery
    ? bonds
        .filter(
          (b) =>
            b.isin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 10)
    : [];

  const handleSubmit = () => {
    console.log("Mid-match request:", { bond: selectedBond, side, quantity });
  };

  return (
    <TradingLayout>
      <div className="p-4 space-y-4 h-full overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Mid-Match</h1>
            <p className="text-sm text-muted-foreground">
              Find counterparties at mid-market price
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* New Request Panel */}
          <Card className="bg-card border-border col-span-1">
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Crosshair className="h-4 w-4" />
                New Mid-Match Request
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Bond Search */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase">
                  Search Bond
                </label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter ISIN or name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                {filteredBonds.length > 0 && (
                  <div className="border border-border rounded-md max-h-40 overflow-auto">
                    {filteredBonds.map((bond) => (
                      <div
                        key={bond.id}
                        onClick={() => {
                          setSelectedBond(bond.isin);
                          setSearchQuery(bond.isin);
                        }}
                        className="px-3 py-2 text-sm hover:bg-accent cursor-pointer border-b border-border last:border-0"
                      >
                        <div className="font-mono">{bond.isin}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {bond.name}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Side Selection */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase">
                  Side
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={side === "BUY" ? "default" : "outline"}
                    onClick={() => setSide("BUY")}
                    className={side === "BUY" ? "bg-buy hover:bg-buy/90" : ""}
                  >
                    BUY
                  </Button>
                  <Button
                    variant={side === "SELL" ? "default" : "outline"}
                    onClick={() => setSide("SELL")}
                    className={
                      side === "SELL" ? "bg-sell hover:bg-sell/90" : ""
                    }
                  >
                    SELL
                  </Button>
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase">
                  Quantity
                </label>
                <Input
                  type="text"
                  value={parseInt(quantity).toLocaleString()}
                  onChange={(e) =>
                    setQuantity(e.target.value.replace(/,/g, ""))
                  }
                  className="text-right tabular-nums"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => setQuantity("10000000")}
                  >
                    10M
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => setQuantity("25000000")}
                  >
                    25M
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => setQuantity("50000000")}
                  >
                    50M
                  </Button>
                </div>
              </div>

              {/* Submit */}
              <Button
                onClick={handleSubmit}
                disabled={!selectedBond}
                className="w-full gap-2"
              >
                <Crosshair className="h-4 w-4" />
                Find Match
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Your order will be matched anonymously at mid-market price
              </p>
            </CardContent>
          </Card>

          {/* Active Requests */}
          <Card className="bg-card border-border col-span-2">
            <CardHeader className="py-3">
              <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Active Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            request.status === "SEARCHING"
                              ? "bg-yellow-500 animate-pulse"
                              : request.status === "MATCHED"
                              ? "bg-live"
                              : "bg-muted"
                          }`}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm">
                              {request.isin}
                            </span>
                            <span
                              className={
                                request.side === "BUY"
                                  ? "text-buy"
                                  : "text-sell"
                              }
                            >
                              {request.side}
                            </span>
                            <span className="text-sm tabular-nums">
                              {(request.quantity / 1000000).toFixed(0)}M
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ID: {request.id}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {request.status === "SEARCHING" && (
                          <div className="flex items-center gap-2 text-yellow-500">
                            <Clock className="h-4 w-4 animate-spin" />
                            <span className="text-sm">Searching...</span>
                          </div>
                        )}
                        {request.status === "MATCHED" && (
                          <div className="flex items-center gap-2 text-live">
                            <CheckCircle2 className="h-4 w-4" />
                            <span className="text-sm">
                              Matched @ {request.matchPrice?.toFixed(3)}
                            </span>
                          </div>
                        )}
                        {request.status === "NO_MATCH" && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <XCircle className="h-4 w-4" />
                            <span className="text-sm">No match found</span>
                          </div>
                        )}

                        <Button variant="ghost" size="sm" className="text-xs">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info Card */}
        <Card className="bg-secondary border-border">
          <CardContent className="py-4">
            <div className="flex items-start gap-4">
              <Crosshair className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h3 className="text-sm font-medium">How Mid-Match Works</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Mid-Match allows you to anonymously find counterparties
                  willing to trade at the mid-market price. Your order is
                  matched against other participants' orders without revealing
                  your identity or intent until execution.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TradingLayout>
  );
}
