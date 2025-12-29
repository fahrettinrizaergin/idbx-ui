"use client";

import { cn } from "@/lib/utils";

type StatusType =
  | "LIVE"
  | "STALE"
  | "INDICATIVE"
  | "PENDING"
  | "WORKING"
  | "FILLED"
  | "PARTIAL"
  | "CANCELLED"
  | "REJECTED"
  | "EXPIRED"
  | "QUOTED"
  | "ACCEPTED";

interface StatusBadgeProps {
  status: StatusType;
  size?: "sm" | "md";
  className?: string;
}

const statusStyles: Record<StatusType, string> = {
  LIVE: "bg-live/20 text-live",
  STALE: "bg-stale/20 text-stale",
  INDICATIVE: "bg-blue-500/20 text-blue-400",
  PENDING: "bg-yellow-500/20 text-yellow-400",
  WORKING: "bg-blue-500/20 text-blue-400",
  FILLED: "bg-live/20 text-live",
  PARTIAL: "bg-orange-500/20 text-orange-400",
  CANCELLED: "bg-muted text-muted-foreground",
  REJECTED: "bg-sell/20 text-sell",
  EXPIRED: "bg-muted text-muted-foreground",
  QUOTED: "bg-blue-500/20 text-blue-400",
  ACCEPTED: "bg-live/20 text-live",
};

export function StatusBadge({
  status,
  size = "sm",
  className,
}: StatusBadgeProps) {
  const sizeClasses = {
    sm: "px-1.5 py-0.5 text-[10px]",
    md: "px-2 py-1 text-xs",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded font-semibold uppercase tracking-wide",
        statusStyles[status] || "bg-muted text-muted-foreground",
        sizeClasses[size],
        className
      )}
    >
      {status}
    </span>
  );
}
