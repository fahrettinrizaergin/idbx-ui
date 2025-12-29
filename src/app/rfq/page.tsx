"use client";

import { useState } from "react";
import { TradingLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/trading/common/status-badge";
import { getMockRFQs, getDealers } from "@/services/mock";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Clock, CheckCircle, XCircle } from "lucide-react";
import { format } from "date-fns";

export default function RFQPage() {
  const [rfqs] = useState(() => getMockRFQs());
  const [dealers] = useState(() => getDealers());
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("active");

  const activeRFQs = rfqs.filter((r) =>
    ["PENDING", "QUOTED"].includes(r.status)
  );
  const completedRFQs = rfqs.filter((r) =>
    ["ACCEPTED", "REJECTED", "EXPIRED"].includes(r.status)
  );

  const displayedRFQs = selectedTab === "active" ? activeRFQs : completedRFQs;

  return (
    <TradingLayout bondCount={0}>
      <div className="p-4 space-y-4 h-full overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Request for Quote</h1>
            <p className="text-sm text-muted-foreground">
              Manage your RFQ requests and responses
            </p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New RFQ
            <kbd className="px-1 py-0.5 text-[10px] bg-primary-foreground/20 rounded">
              R
            </kbd>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Pending</p>
                  <p className="text-xl font-bold tabular-nums">
                    {rfqs.filter((r) => r.status === "PENDING").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Quoted</p>
                  <p className="text-xl font-bold tabular-nums">
                    {rfqs.filter((r) => r.status === "QUOTED").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-live" />
                <div>
                  <p className="text-xs text-muted-foreground">Accepted</p>
                  <p className="text-xl font-bold tabular-nums">
                    {rfqs.filter((r) => r.status === "ACCEPTED").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <XCircle className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Expired</p>
                  <p className="text-xl font-bold tabular-nums">
                    {rfqs.filter((r) => r.status === "EXPIRED").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RFQ Table */}
        <Card className="bg-card border-border">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <CardHeader className="py-3 flex flex-row items-center justify-between">
              <TabsList className="bg-secondary">
                <TabsTrigger value="active">
                  Active ({activeRFQs.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Completed ({completedRFQs.length})
                </TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent className="p-0">
              <TabsContent value={selectedTab} className="m-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-xs">ID</TableHead>
                      <TableHead className="text-xs">ISIN</TableHead>
                      <TableHead className="text-xs">Bond</TableHead>
                      <TableHead className="text-xs">Side</TableHead>
                      <TableHead className="text-xs text-right">
                        Quantity
                      </TableHead>
                      <TableHead className="text-xs">Status</TableHead>
                      <TableHead className="text-xs">Quotes</TableHead>
                      <TableHead className="text-xs">Created</TableHead>
                      <TableHead className="text-xs">Expires</TableHead>
                      <TableHead className="text-xs">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedRFQs.map((rfq) => (
                      <TableRow key={rfq.id} className="h-10">
                        <TableCell className="font-mono text-xs">
                          {rfq.id}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {rfq.isin}
                        </TableCell>
                        <TableCell
                          className="text-sm truncate max-w-[150px]"
                          title={rfq.bondName}
                        >
                          {rfq.bondName}
                        </TableCell>
                        <TableCell>
                          <span
                            className={
                              rfq.side === "BUY"
                                ? "text-buy"
                                : rfq.side === "SELL"
                                ? "text-sell"
                                : "text-primary"
                            }
                          >
                            {rfq.side}
                          </span>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {(rfq.quantity / 1000000).toFixed(0)}M
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={rfq.status} />
                        </TableCell>
                        <TableCell className="tabular-nums">
                          {rfq.quotes.length}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {format(rfq.createdAt, "HH:mm:ss")}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {format(rfq.expiresAt, "HH:mm:ss")}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs"
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>

      {/* Create RFQ Modal */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-lg bg-card">
          <DialogHeader>
            <DialogTitle>Create New RFQ</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase">
                ISIN
              </label>
              <Input placeholder="Enter ISIN..." className="font-mono" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase">
                  Side
                </label>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    BUY
                  </Button>
                  <Button variant="outline" className="flex-1">
                    SELL
                  </Button>
                  <Button variant="outline" className="flex-1">
                    2-WAY
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase">
                  Quantity
                </label>
                <Input
                  type="text"
                  placeholder="10,000,000"
                  className="text-right tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase">
                Send to Dealers
              </label>
              <div className="grid grid-cols-5 gap-2">
                {dealers.map((dealer) => (
                  <Button
                    key={dealer.code}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    {dealer.code}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button>Send RFQ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TradingLayout>
  );
}
