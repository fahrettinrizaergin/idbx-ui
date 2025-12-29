"use client";

import { useState, useCallback } from "react";
import { TradingLayout } from "@/components/layout";
import { MatrixGrid } from "@/components/trading/matrix";
import { useMarketData } from "@/hooks/use-market-data";
import { BondWithQuote } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Watchlist,
  BondDetailPanel,
  MarketTicker,
  NotificationToast,
  useNotifications,
} from "@/components/trading/common";
import {
  Search,
  RefreshCw,
  Filter,
  Zap,
  Activity,
  TrendingUp,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";

type ActionType = "BUY" | "SELL" | "RFQ" | "MID_MATCH";

interface ActionModalState {
  open: boolean;
  type: ActionType | null;
  bond: BondWithQuote | null;
}

export default function MatrixPage() {
  const { bonds, isLoading, lastUpdate, refresh } = useMarketData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBond, setSelectedBond] = useState<BondWithQuote | null>(null);
  const [showDetailPanel, setShowDetailPanel] = useState(true);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [actionModal, setActionModal] = useState<ActionModalState>({
    open: false,
    type: null,
    bond: null,
  });
  const [quantity, setQuantity] = useState("10000000");
  const { notifications, addNotification, dismissNotification } =
    useNotifications();

  // Filter bonds by search
  const filteredBonds = searchQuery
    ? bonds.filter(
        (b) =>
          b.isin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.issuer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : bonds;

  const handleAction = useCallback((type: ActionType, bond: BondWithQuote) => {
    setActionModal({ open: true, type, bond });
  }, []);

  const handleBuy = useCallback(
    (bond: BondWithQuote) => handleAction("BUY", bond),
    [handleAction]
  );
  const handleSell = useCallback(
    (bond: BondWithQuote) => handleAction("SELL", bond),
    [handleAction]
  );
  const handleRFQ = useCallback(
    (bond: BondWithQuote) => handleAction("RFQ", bond),
    [handleAction]
  );
  const handleMidMatch = useCallback(
    (bond: BondWithQuote) => handleAction("MID_MATCH", bond),
    [handleAction]
  );

  const handleBondSelect = useCallback((bond: BondWithQuote) => {
    setSelectedBond(bond);
  }, []);

  const closeModal = useCallback(() => {
    setActionModal({ open: false, type: null, bond: null });
  }, []);

  const handleConfirmAction = useCallback(() => {
    if (actionModal.bond && actionModal.type) {
      addNotification({
        type: "success",
        title: `${actionModal.type} Order Submitted`,
        message: `${actionModal.bond.isin} - ${parseInt(
          quantity
        ).toLocaleString()} @ ${
          actionModal.type === "BUY"
            ? actionModal.bond.quote.ask.toFixed(3)
            : actionModal.bond.quote.bid.toFixed(3)
        }`,
      });
    }
    closeModal();
  }, [actionModal, quantity, closeModal, addNotification]);

  const handleAddToWatchlist = useCallback((id: string) => {
    setWatchlistIds((prev) => [...prev, id]);
  }, []);

  const handleRemoveFromWatchlist = useCallback((id: string) => {
    setWatchlistIds((prev) => prev.filter((wid) => wid !== id));
  }, []);

  const formatQuantity = (val: string) => {
    const num = parseInt(val.replace(/,/g, ""));
    if (isNaN(num)) return "0";
    return num.toLocaleString();
  };

  const liveCount = filteredBonds.filter(
    (b) => b.quote.status === "LIVE"
  ).length;
  const staleCount = filteredBonds.filter(
    (b) => b.quote.status === "STALE"
  ).length;

  return (
    <TradingLayout bondCount={filteredBonds.length} lastUpdate={lastUpdate}>
      {/* Market Ticker */}
      <MarketTicker bonds={bonds} />

      <div className="flex flex-1 min-h-0">
        {/* Main Content */}
        <div className="flex-1 flex flex-col p-4 gap-4 min-w-0">
          {/* Toolbar */}
          <Card className="overflow-hidden flex-shrink-0">
            <CardContent className="py-3 px-4">
              <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search ISIN, name, issuer... (press /)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-9 text-sm"
                  />
                </div>

                {/* Filters */}
                <Button variant="outline" size="sm" className="h-9 gap-2">
                  <Filter className="h-3.5 w-3.5" />
                  Filters
                </Button>

                {/* Refresh */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refresh}
                  disabled={isLoading}
                  className="h-9 gap-2"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>

                {/* Stats */}
                <div className="ml-auto flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-buy-muted">
                    <Activity className="h-3.5 w-3.5 text-buy" />
                    <span className="text-xs font-medium text-buy tabular-nums">
                      {liveCount} LIVE
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stale/10">
                    <TrendingUp className="h-3.5 w-3.5 text-stale" />
                    <span className="text-xs font-medium text-stale tabular-nums">
                      {staleCount} STALE
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setShowDetailPanel(!showDetailPanel)}
                    className="text-muted-foreground"
                  >
                    {showDetailPanel ? (
                      <PanelRightClose className="h-4 w-4" />
                    ) : (
                      <PanelRightOpen className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Matrix Grid */}
          <div className="flex-1 min-h-0">
            {isLoading ? (
              <Card className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                  <span>Loading market data...</span>
                </div>
              </Card>
            ) : (
              <MatrixGrid
                bonds={filteredBonds}
                onBuy={handleBuy}
                onSell={handleSell}
                onRFQ={handleRFQ}
                onMidMatch={handleMidMatch}
                onBondSelect={handleBondSelect}
                selectedBondId={selectedBond?.id}
              />
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        {showDetailPanel && (
          <div className="w-72 border-l border-border/50 flex flex-col bg-[#08080a]">
            {/* Watchlist */}
            <div className="p-3 border-b border-border/30">
              <Watchlist
                bonds={bonds}
                watchlistIds={watchlistIds}
                onAddToWatchlist={handleAddToWatchlist}
                onRemoveFromWatchlist={handleRemoveFromWatchlist}
                onBondSelect={handleBondSelect}
              />
            </div>

            {/* Bond Detail Panel */}
            <div className="flex-1 p-3 overflow-hidden">
              <BondDetailPanel
                bond={selectedBond}
                onClose={() => setSelectedBond(null)}
                onBuy={handleBuy}
                onSell={handleSell}
                onRFQ={handleRFQ}
              />
            </div>
          </div>
        )}
      </div>

      {/* Notifications */}
      <NotificationToast
        notifications={notifications}
        onDismiss={dismissNotification}
      />

      {/* Action Modal */}
      <Dialog
        open={actionModal.open}
        onOpenChange={(open) => !open && closeModal()}
      >
        <DialogContent className="sm:max-w-md overflow-hidden">
          <div
            className={`absolute inset-0 opacity-10 pointer-events-none ${
              actionModal.type === "BUY"
                ? "bg-gradient-to-br from-buy to-transparent"
                : actionModal.type === "SELL"
                ? "bg-gradient-to-br from-sell to-transparent"
                : "bg-gradient-to-br from-primary to-transparent"
            }`}
          />

          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  actionModal.type === "BUY"
                    ? "bg-buy-muted"
                    : actionModal.type === "SELL"
                    ? "bg-sell-muted"
                    : "bg-primary/10"
                }`}
              >
                <Zap
                  className={`h-4 w-4 ${
                    actionModal.type === "BUY"
                      ? "text-buy"
                      : actionModal.type === "SELL"
                      ? "text-sell"
                      : "text-primary"
                  }`}
                />
              </div>
              <div>
                <span
                  className={
                    actionModal.type === "BUY"
                      ? "text-buy"
                      : actionModal.type === "SELL"
                      ? "text-sell"
                      : "text-primary"
                  }
                >
                  {actionModal.type}
                </span>
                <span className="text-muted-foreground ml-2 font-normal">
                  {actionModal.bond?.isin}
                </span>
              </div>
            </DialogTitle>
          </DialogHeader>

          {actionModal.bond && (
            <div className="space-y-4">
              {/* Bond Info */}
              <Card className="border-border/50">
                <CardContent className="py-3 space-y-2">
                  <div className="text-sm font-medium">
                    {actionModal.bond.name}
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Coupon: {actionModal.bond.coupon.toFixed(3)}%</span>
                    <span>
                      Maturity:{" "}
                      {new Date(actionModal.bond.maturity).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-buy" />
                      <span className="text-buy font-medium tabular-nums">
                        Bid: {actionModal.bond.quote.bid.toFixed(3)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-sell" />
                      <span className="text-sell font-medium tabular-nums">
                        Ask: {actionModal.bond.quote.ask.toFixed(3)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quantity Input */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Quantity (Face Value)
                </label>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={formatQuantity(quantity)}
                    onChange={(e) =>
                      setQuantity(e.target.value.replace(/,/g, ""))
                    }
                    className="text-right tabular-nums font-medium"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity("10000000")}
                    className="flex-1 text-xs"
                  >
                    10M
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity("50000000")}
                    className="flex-1 text-xs"
                  >
                    50M
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity("100000000")}
                    className="flex-1 text-xs"
                  >
                    100M
                  </Button>
                </div>
              </div>

              {/* Price Summary */}
              <Card
                className={`border-2 ${
                  actionModal.type === "BUY"
                    ? "border-sell/30 bg-sell-muted"
                    : actionModal.type === "SELL"
                    ? "border-buy/30 bg-buy-muted"
                    : "border-primary/30 bg-primary/5"
                }`}
              >
                <CardContent className="py-3 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Estimated Price
                  </span>
                  <span
                    className={`text-xl font-bold tabular-nums ${
                      actionModal.type === "BUY" ? "text-sell" : "text-buy"
                    }`}
                  >
                    {actionModal.type === "BUY"
                      ? actionModal.bond.quote.ask.toFixed(3)
                      : actionModal.bond.quote.bid.toFixed(3)}
                  </span>
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter className="gap-2 mt-2">
            <Button variant="outline" onClick={closeModal}>
              Cancel
              <kbd>Esc</kbd>
            </Button>
            <Button
              onClick={handleConfirmAction}
              variant={
                actionModal.type === "BUY"
                  ? "buy"
                  : actionModal.type === "SELL"
                  ? "sell"
                  : "default"
              }
              className="min-w-[120px]"
            >
              Confirm {actionModal.type}
              <kbd>Enter</kbd>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TradingLayout>
  );
}
