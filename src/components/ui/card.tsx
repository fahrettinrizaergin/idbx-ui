import * as React from "react";

import { cn } from "@/lib/utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "relative bg-gradient-to-b from-card via-card to-card/95 text-card-foreground rounded-lg overflow-hidden",
        "border border-border/50",
        "shadow-xl shadow-black/20",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.02] before:to-transparent before:pointer-events-none",
        "transition-all duration-200",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1 px-5 pt-4 pb-0", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-sm font-semibold leading-none tracking-tight",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("absolute top-4 right-4", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-5 py-4", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-5 pb-4 pt-0", className)}
      {...props}
    />
  );
}

// Premium Trading Stat Card
function StatCard({
  className,
  icon: Icon,
  label,
  value,
  trend,
  trendValue,
  accentColor = "primary",
  ...props
}: React.ComponentProps<"div"> & {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  accentColor?: "primary" | "buy" | "sell";
}) {
  const accentStyles = {
    primary: "from-primary/10 border-primary/20",
    buy: "from-buy/10 border-buy/20",
    sell: "from-sell/10 border-sell/20",
  };

  const iconStyles = {
    primary: "text-primary bg-primary/10",
    buy: "text-buy bg-buy/10",
    sell: "text-sell bg-sell/10",
  };

  return (
    <div
      data-slot="stat-card"
      className={cn(
        "relative overflow-hidden rounded-lg",
        "bg-gradient-to-br from-card via-card to-card/90",
        "border border-border/40",
        "shadow-lg shadow-black/20",
        "p-5 transition-all duration-300",
        "hover:shadow-xl hover:border-border/60 hover:scale-[1.01]",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:pointer-events-none",
        `before:${accentStyles[accentColor]}`,
        className
      )}
      {...props}
    >
      {/* Subtle corner accent */}
      <div
        className={cn(
          "absolute top-0 right-0 w-24 h-24 opacity-30",
          accentColor === "primary" &&
            "bg-gradient-to-bl from-primary/20 to-transparent",
          accentColor === "buy" &&
            "bg-gradient-to-bl from-buy/20 to-transparent",
          accentColor === "sell" &&
            "bg-gradient-to-bl from-sell/20 to-transparent"
        )}
      />

      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            {label}
          </p>
          <p className="text-2xl font-bold tabular-nums tracking-tight">
            {value}
          </p>
          {trendValue && (
            <div
              className={cn(
                "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
                trend === "up" && "bg-buy/10 text-buy",
                trend === "down" && "bg-sell/10 text-sell",
                trend === "neutral" && "bg-muted text-muted-foreground"
              )}
            >
              {trend === "up" && <span>▲</span>}
              {trend === "down" && <span>▼</span>}
              {trendValue}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn("p-2.5 rounded-lg", iconStyles[accentColor])}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}

// Terminal-style Panel
function TerminalPanel({
  className,
  title,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  title?: string;
}) {
  return (
    <div
      data-slot="terminal-panel"
      className={cn(
        "relative rounded-lg overflow-hidden",
        "bg-gradient-to-b from-[#0a0a0d] to-[#08080a]",
        "border border-border/60",
        "shadow-2xl shadow-black/40",
        className
      )}
      {...props}
    >
      {title && (
        <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border/50">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-sell/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-stale/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-buy/60" />
          </div>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  StatCard,
  TerminalPanel,
};
