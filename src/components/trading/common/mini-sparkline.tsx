"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface MiniSparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: "buy" | "sell" | "primary" | "muted";
  showArea?: boolean;
  className?: string;
}

export function MiniSparkline({
  data,
  width = 80,
  height = 24,
  color = "primary",
  showArea = true,
  className,
}: MiniSparklineProps) {
  const { pathD, areaD, trend } = useMemo(() => {
    if (data.length < 2) return { pathD: "", areaD: "", trend: "neutral" };

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 2;
    const effectiveHeight = height - padding * 2;
    const effectiveWidth = width - padding * 2;

    const points = data.map((value, index) => {
      const x = padding + (index / (data.length - 1)) * effectiveWidth;
      const y =
        padding + effectiveHeight - ((value - min) / range) * effectiveHeight;
      return { x, y };
    });

    const pathD = points
      .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
      .join(" ");
    const areaD = `${pathD} L ${
      points[points.length - 1].x
    } ${height} L ${padding} ${height} Z`;

    const trend =
      data[data.length - 1] > data[0]
        ? "up"
        : data[data.length - 1] < data[0]
        ? "down"
        : "neutral";

    return { pathD, areaD, trend };
  }, [data, width, height]);

  const strokeColor =
    {
      buy: "#00d26a",
      sell: "#ff3b5c",
      primary: "#f59e0b",
      muted: "#6b6b76",
    }[color] ||
    (trend === "up" ? "#00d26a" : trend === "down" ? "#ff3b5c" : "#6b6b76");

  const gradientId = `sparkline-gradient-${Math.random()
    .toString(36)
    .slice(2)}`;

  return (
    <svg
      width={width}
      height={height}
      className={cn("overflow-visible", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showArea && areaD && <path d={areaD} fill={`url(#${gradientId})`} />}
      {pathD && (
        <path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

// Generate fake sparkline data
export function generateSparklineData(
  length: number = 20,
  volatility: number = 0.02
): number[] {
  const data: number[] = [];
  let value = 100;

  for (let i = 0; i < length; i++) {
    value = value * (1 + (Math.random() - 0.5) * volatility);
    data.push(value);
  }

  return data;
}
