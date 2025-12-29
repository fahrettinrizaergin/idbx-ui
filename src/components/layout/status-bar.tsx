"use client";

import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Wifi, WifiOff, Clock, Activity } from "lucide-react";

interface StatusBarProps {
  lastUpdate: Date | null;
  bondCount: number;
  isConnected?: boolean;
  className?: string;
}

export function StatusBar({
  lastUpdate,
  bondCount,
  isConnected = true,
  className,
}: StatusBarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between h-7 px-4",
        "bg-gradient-to-b from-[#0a0a0c] to-[#070708]",
        "border-t border-border/30",
        "text-[10px] font-medium",
        className
      )}
    >
      {/* Left side */}
      <div className="flex items-center gap-5">
        {/* Connection status */}
        <div className="flex items-center gap-1.5">
          {isConnected ? (
            <>
              <div className="relative">
                <Wifi className="h-3 w-3 text-buy" />
                <div className="absolute inset-0 blur-sm bg-buy/30" />
              </div>
              <span className="text-buy">Connected</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3 w-3 text-sell" />
              <span className="text-sell">Disconnected</span>
            </>
          )}
        </div>

        {/* Instruments */}
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Activity className="h-3 w-3" />
          <span>{bondCount} instruments</span>
        </div>

        {/* Latency indicator */}
        <div className="flex items-center gap-1 text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-buy animate-pulse" />
          <span>12ms</span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">
        {/* Last update */}
        {lastUpdate && (
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Last: {format(lastUpdate, "HH:mm:ss")}</span>
          </div>
        )}

        {/* Market status */}
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-buy" />
          <span className="text-buy">MARKET OPEN</span>
        </div>

        {/* Current time */}
        <div className="text-foreground tabular-nums">
          {format(new Date(), "EEE, MMM d, yyyy")}
          <span className="mx-1.5 text-muted-foreground">|</span>
          <span className="font-semibold">
            {format(new Date(), "HH:mm:ss")}
          </span>
        </div>
      </div>
    </div>
  );
}
