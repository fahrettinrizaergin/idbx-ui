"use client";

import { cn } from "@/lib/utils";
import { MatrixColumnType } from "./matrix-cell";
import { ChevronUp, ChevronDown } from "lucide-react";

export interface ColumnDef {
  id: MatrixColumnType;
  label: string;
  width: string;
  sortable?: boolean;
}

export const MATRIX_COLUMNS: ColumnDef[] = [
  { id: "isin", label: "ISIN", width: "w-36", sortable: true },
  { id: "name", label: "ISSUER / NAME", width: "w-56", sortable: true },
  { id: "coupon", label: "COUPON", width: "w-24", sortable: true },
  { id: "maturity", label: "MATURITY", width: "w-28", sortable: true },
  { id: "bid", label: "BID", width: "w-28", sortable: true },
  { id: "ask", label: "ASK", width: "w-28", sortable: true },
  { id: "spread", label: "SPREAD", width: "w-20", sortable: true },
  { id: "size10m", label: "10MM", width: "w-20", sortable: false },
  { id: "size50m", label: "50MM", width: "w-20", sortable: false },
  { id: "size100m", label: "100MM", width: "w-20", sortable: false },
  { id: "status", label: "STATUS", width: "w-24", sortable: true },
];

interface MatrixHeaderProps {
  columns: ColumnDef[];
  sortColumn?: MatrixColumnType;
  sortDirection?: "asc" | "desc";
  onSort: (column: MatrixColumnType) => void;
}

export function MatrixHeader({
  columns,
  sortColumn,
  sortDirection,
  onSort,
}: MatrixHeaderProps) {
  return (
    <div
      role="row"
      className="flex bg-gradient-to-b from-muted/40 to-muted/20 border-b-2 border-primary/30 sticky top-0 z-20"
    >
      {columns.map((column) => {
        const isActive = sortColumn === column.id;

        return (
          <div
            key={column.id}
            role="columnheader"
            onClick={() => column.sortable && onSort(column.id)}
            className={cn(
              "px-3 py-2.5 flex items-center gap-1.5",
              "text-[10px] font-bold uppercase tracking-widest",
              "border-r border-border/20",
              column.width,
              column.id === "isin" && "sticky left-0 z-10 bg-muted/40",
              column.sortable &&
                "cursor-pointer hover:bg-white/5 transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <span>{column.label}</span>
            {column.sortable && (
              <div className="flex flex-col -space-y-1">
                <ChevronUp
                  className={cn(
                    "h-2.5 w-2.5 transition-colors",
                    isActive && sortDirection === "asc"
                      ? "text-primary"
                      : "text-muted-foreground/30"
                  )}
                />
                <ChevronDown
                  className={cn(
                    "h-2.5 w-2.5 transition-colors",
                    isActive && sortDirection === "desc"
                      ? "text-primary"
                      : "text-muted-foreground/30"
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
