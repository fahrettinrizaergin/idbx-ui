"use client";

import { TradingLayout } from "@/components/layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Bell,
  Monitor,
  Keyboard,
  Database,
  Shield,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <TradingLayout>
      <div className="p-4 h-full overflow-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Settings
            </h1>
            <p className="text-sm text-muted-foreground">
              Configure your trading platform preferences
            </p>
          </div>

          <Tabs defaultValue="general" className="space-y-4">
            <TabsList className="bg-secondary">
              <TabsTrigger value="general" className="gap-2">
                <Monitor className="h-4 w-4" />
                General
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="shortcuts" className="gap-2">
                <Keyboard className="h-4 w-4" />
                Shortcuts
              </TabsTrigger>
              <TabsTrigger value="data" className="gap-2">
                <Database className="h-4 w-4" />
                Data
              </TabsTrigger>
              <TabsTrigger value="security" className="gap-2">
                <Shield className="h-4 w-4" />
                Security
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Display Settings</CardTitle>
                  <CardDescription>
                    Customize how the platform displays information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Theme</label>
                      <select className="w-full h-9 px-3 bg-secondary border border-border rounded-md text-sm">
                        <option value="dark">Dark (Default)</option>
                        <option value="light">Light</option>
                        <option value="system">System</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Decimal Precision
                      </label>
                      <select className="w-full h-9 px-3 bg-secondary border border-border rounded-md text-sm">
                        <option value="2">2 decimals</option>
                        <option value="3">3 decimals</option>
                        <option value="4">4 decimals</option>
                      </select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Default Quantity
                    </label>
                    <Input
                      type="text"
                      defaultValue="10,000,000"
                      className="max-w-xs text-right tabular-nums"
                    />
                    <p className="text-xs text-muted-foreground">
                      Default order quantity for quick order entry
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Price Update Interval
                    </label>
                    <select className="w-full max-w-xs h-9 px-3 bg-secondary border border-border rounded-md text-sm">
                      <option value="500">500ms</option>
                      <option value="1000">1 second</option>
                      <option value="2000">2 seconds</option>
                      <option value="5000">5 seconds</option>
                    </select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications */}
            <TabsContent value="notifications">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">
                    Notification Preferences
                  </CardTitle>
                  <CardDescription>
                    Configure alerts and notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      label: "Order Executions",
                      desc: "Notify when orders are filled",
                    },
                    {
                      label: "RFQ Responses",
                      desc: "Notify when dealers respond to RFQs",
                    },
                    {
                      label: "Price Alerts",
                      desc: "Notify on significant price movements",
                    },
                    {
                      label: "System Updates",
                      desc: "Platform maintenance and updates",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors"></div>
                      </label>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Shortcuts */}
            <TabsContent value="shortcuts">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">
                    Keyboard Shortcuts
                  </CardTitle>
                  <CardDescription>
                    View and customize keyboard shortcuts
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    {[
                      { key: "B", action: "Quick Buy" },
                      { key: "S", action: "Quick Sell" },
                      { key: "R", action: "Open RFQ" },
                      { key: "M", action: "Mid-Match" },
                      { key: "↑ / ↓", action: "Navigate rows" },
                      { key: "← / →", action: "Navigate columns" },
                      { key: "Enter", action: "Confirm action" },
                      { key: "Escape", action: "Cancel / Close" },
                      { key: "Shift + ?", action: "Show shortcuts help" },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between py-2 px-3 rounded hover:bg-accent"
                      >
                        <span className="text-sm">{item.action}</span>
                        <kbd className="px-2 py-1 text-xs font-mono bg-muted text-muted-foreground rounded border border-border">
                          {item.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Data */}
            <TabsContent value="data">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Data Sources</CardTitle>
                  <CardDescription>
                    Configure market data connections
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-secondary rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Mock Data Service</p>
                        <p className="text-xs text-muted-foreground">
                          Development mode - using simulated data
                        </p>
                      </div>
                      <span className="flex items-center gap-2 text-xs text-live">
                        <span className="w-2 h-2 rounded-full bg-live"></span>
                        Connected
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">API Endpoint</label>
                    <Input
                      type="text"
                      placeholder="https://api.example.com/v1"
                      disabled
                      className="bg-muted"
                    />
                    <p className="text-xs text-muted-foreground">
                      Production API endpoint (disabled in development)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security */}
            <TabsContent value="security">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Security Settings</CardTitle>
                  <CardDescription>
                    Manage authentication and security preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Session Timeout
                    </label>
                    <select className="w-full max-w-xs h-9 px-3 bg-secondary border border-border rounded-md text-sm">
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium">
                        Confirm Large Orders
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Require confirmation for orders above 50M
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors"></div>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </div>
      </div>
    </TradingLayout>
  );
}
