"use client";

import { useState, useMemo } from "react";
import { TradingLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/trading/common/status-badge";
import { getMockBlotterEntries } from "@/services/mock";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { format } from "date-fns";

export default function BlotterPage() {
  const [entries] = useState(() => getMockBlotterEntries());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const filteredEntries = useMemo(() => {
    let result = entries;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.order.isin.toLowerCase().includes(query) ||
          e.order.id.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "ALL") {
      result = result.filter((e) => e.order.status === statusFilter);
    }

    return result;
  }, [entries, searchQuery, statusFilter]);

  // Stats
  const filledOrders = entries.filter((e) => e.order.filledQuantity > 0);
  const totalPnL = filledOrders.reduce((sum, e) => sum + (e.pnl || 0), 0);
  const totalVolume = filledOrders.reduce(
    (sum, e) => sum + e.order.filledQuantity,
    0
  );

  return (
    <TradingLayout>
      <div className="p-4 space-y-4 h-full overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Blotter</h1>
            <p className="text-sm text-muted-foreground">
              Order history and execution details
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold tabular-nums">
                {entries.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Filled</p>
              <p className="text-2xl font-bold tabular-nums text-live">
                {entries.filter((e) => e.order.status === "FILLED").length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <p className="text-xs text-muted-foreground">Total Volume</p>
              <p className="text-2xl font-bold tabular-nums">
                ${(totalVolume / 1000000).toFixed(0)}M
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">P&L</p>
                  <p
                    className={`text-2xl font-bold tabular-nums ${
                      totalPnL >= 0 ? "text-buy" : "text-sell"
                    }`}
                  >
                    {totalPnL >= 0 ? "+" : ""}${totalPnL.toLocaleString()}
                  </p>
                </div>
                {totalPnL >= 0 ? (
                  <TrendingUp className="h-6 w-6 text-buy opacity-50" />
                ) : (
                  <TrendingDown className="h-6 w-6 text-sell opacity-50" />
                )}
              </div>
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
                  placeholder="Search order ID, ISIN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-8"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-8 px-2 text-sm bg-secondary border border-border rounded-md"
                >
                  <option value="ALL">All</option>
                  <option value="PENDING">Pending</option>
                  <option value="WORKING">Working</option>
                  <option value="FILLED">Filled</option>
                  <option value="PARTIAL">Partial</option>
                  <option value="CANCELLED">Cancelled</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>

              <span className="ml-auto text-xs text-muted-foreground">
                {filteredEntries.length} orders
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Blotter Table */}
        <Card className="bg-card border-border">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs w-28">Order ID</TableHead>
                  <TableHead className="text-xs">ISIN</TableHead>
                  <TableHead className="text-xs">Side</TableHead>
                  <TableHead className="text-xs">Type</TableHead>
                  <TableHead className="text-xs text-right">Qty</TableHead>
                  <TableHead className="text-xs text-right">Filled</TableHead>
                  <TableHead className="text-xs text-right">Price</TableHead>
                  <TableHead className="text-xs text-right">
                    Avg Price
                  </TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs text-right">P&L</TableHead>
                  <TableHead className="text-xs">Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => (
                  <TableRow
                    key={entry.id}
                    className="h-10 cursor-pointer hover:bg-accent/50"
                  >
                    <TableCell className="font-mono text-xs">
                      {entry.order.id}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {entry.order.isin}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          entry.order.side === "BUY" ? "text-buy" : "text-sell"
                        }
                      >
                        {entry.order.side}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs">
                      {entry.order.type}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {(entry.order.quantity / 1000000).toFixed(0)}M
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {entry.order.filledQuantity > 0
                        ? `${(entry.order.filledQuantity / 1000000).toFixed(
                            0
                          )}M`
                        : "-"}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {entry.order.price?.toFixed(3) || "-"}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {entry.order.avgPrice?.toFixed(3) || "-"}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={entry.order.status} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {entry.pnl !== undefined ? (
                        <span
                          className={entry.pnl >= 0 ? "text-buy" : "text-sell"}
                        >
                          {entry.pnl >= 0 ? "+" : ""}
                          {entry.pnl.toLocaleString()}
                        </span>
                      ) : (
                        "-"
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(entry.order.createdAt, "MM/dd HH:mm")}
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
