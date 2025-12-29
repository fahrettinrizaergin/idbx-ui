"use client";

import { useState, useMemo } from "react";
import { TradingLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMockMarketAxes } from "@/services/mock";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import { format } from "date-fns";

export default function MarketAxesPage() {
  const [axes] = useState(() => getMockMarketAxes());
  const [searchQuery, setSearchQuery] = useState("");
  const [sideFilter, setSideFilter] = useState<"ALL" | "BUY" | "SELL">("ALL");
  const [sortBy, setSortBy] = useState<"size" | "time">("time");

  const filteredAxes = useMemo(() => {
    let result = axes;

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.isin.toLowerCase().includes(query) ||
          a.bondName.toLowerCase().includes(query) ||
          a.dealer.toLowerCase().includes(query)
      );
    }

    // Filter by side
    if (sideFilter !== "ALL") {
      result = result.filter((a) => a.side === sideFilter);
    }

    // Sort
    if (sortBy === "size") {
      result = [...result].sort((a, b) => b.size - a.size);
    } else {
      result = [...result].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return result;
  }, [axes, searchQuery, sideFilter, sortBy]);

  const buyAxes = axes.filter((a) => a.side === "BUY");
  const sellAxes = axes.filter((a) => a.side === "SELL");
  const totalSize = axes.reduce((sum, a) => sum + a.size, 0);

  return (
    <TradingLayout>
      <div className="p-4 space-y-4 h-full overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Market Axes</h1>
            <p className="text-sm text-muted-foreground">
              Dealer inventory and trading interest
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Total Axes</p>
              <p className="text-2xl font-bold tabular-nums">{axes.length}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Buy Interest</p>
              <p className="text-2xl font-bold tabular-nums text-buy">
                {buyAxes.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Sell Interest</p>
              <p className="text-2xl font-bold tabular-nums text-sell">
                {sellAxes.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Total Size</p>
              <p className="text-2xl font-bold tabular-nums">
                ${(totalSize / 1000000000).toFixed(1)}B
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="py-3">
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search ISIN, bond, dealer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-8 text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Side:</span>
                <div className="flex">
                  <Button
                    variant={sideFilter === "ALL" ? "default" : "outline"}
                    size="sm"
                    className="h-7 rounded-r-none"
                    onClick={() => setSideFilter("ALL")}
                  >
                    All
                  </Button>
                  <Button
                    variant={sideFilter === "BUY" ? "default" : "outline"}
                    size="sm"
                    className="h-7 rounded-none border-x-0 text-buy"
                    onClick={() => setSideFilter("BUY")}
                  >
                    Buy
                  </Button>
                  <Button
                    variant={sideFilter === "SELL" ? "default" : "outline"}
                    size="sm"
                    className="h-7 rounded-l-none text-sell"
                    onClick={() => setSideFilter("SELL")}
                  >
                    Sell
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Sort:</span>
                <Button
                  variant={sortBy === "time" ? "default" : "outline"}
                  size="sm"
                  className="h-7"
                  onClick={() => setSortBy("time")}
                >
                  Recent
                </Button>
                <Button
                  variant={sortBy === "size" ? "default" : "outline"}
                  size="sm"
                  className="h-7"
                  onClick={() => setSortBy("size")}
                >
                  Size
                </Button>
              </div>

              <span className="ml-auto text-xs text-muted-foreground">
                Showing {filteredAxes.length} of {axes.length}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Axes Table */}
        <Card className="bg-card border-border flex-1">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs w-24">Dealer</TableHead>
                  <TableHead className="text-xs">ISIN</TableHead>
                  <TableHead className="text-xs">Bond</TableHead>
                  <TableHead className="text-xs w-16">Side</TableHead>
                  <TableHead className="text-xs text-right w-24">
                    Size
                  </TableHead>
                  <TableHead className="text-xs text-right w-20">
                    Price
                  </TableHead>
                  <TableHead className="text-xs w-20">Type</TableHead>
                  <TableHead className="text-xs w-24">Valid Until</TableHead>
                  <TableHead className="text-xs w-20">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAxes.map((axe) => (
                  <TableRow
                    key={axe.id}
                    className="h-10 cursor-pointer hover:bg-accent/50"
                  >
                    <TableCell className="font-medium text-sm">
                      {axe.dealerCode}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {axe.isin}
                    </TableCell>
                    <TableCell
                      className="text-sm truncate max-w-[150px]"
                      title={axe.bondName}
                    >
                      {axe.bondName}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          axe.side === "BUY" ? "text-buy" : "text-sell"
                        }
                      >
                        {axe.side}
                      </span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {(axe.size / 1000000).toFixed(0)}M
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {axe.price?.toFixed(2) || "-"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs ${
                          axe.isIndicative ? "text-stale" : "text-live"
                        }`}
                      >
                        {axe.isIndicative ? "IND" : "FIRM"}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(axe.validUntil, "HH:mm")}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-6 text-xs ${
                          axe.side === "BUY" ? "text-sell" : "text-buy"
                        }`}
                      >
                        {axe.side === "BUY" ? "Hit" : "Lift"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </TradingLayout>
  );
}
