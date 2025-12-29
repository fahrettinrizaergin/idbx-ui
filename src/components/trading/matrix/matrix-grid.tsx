"use client";

import { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { BondWithQuote } from "@/types";
import { MatrixCell, MatrixColumnType } from "./matrix-cell";
import { MatrixHeader, MATRIX_COLUMNS } from "./matrix-header";
import { useGridNavigation } from "@/hooks/use-grid-navigation";
import {
  useKeyboardShortcuts,
  ShortcutAction,
} from "@/hooks/use-keyboard-shortcuts";

interface MatrixGridProps {
  bonds: BondWithQuote[];
  onBuy: (bond: BondWithQuote) => void;
  onSell: (bond: BondWithQuote) => void;
  onRFQ: (bond: BondWithQuote) => void;
  onMidMatch: (bond: BondWithQuote) => void;
  onBondSelect: (bond: BondWithQuote) => void;
  selectedBondId?: string;
  className?: string;
}

export function MatrixGrid({
  bonds,
  onBuy,
  onSell,
  onRFQ,
  onMidMatch,
  onBondSelect,
  selectedBondId,
  className,
}: MatrixGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sortColumn, setSortColumn] = useState<MatrixColumnType | undefined>();
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 50 });

  // Sorted bonds
  const sortedBonds = useMemo(() => {
    if (!sortColumn) return bonds;

    return [...bonds].sort((a, b) => {
      let aValue: number | string | Date;
      let bValue: number | string | Date;

      switch (sortColumn) {
        case "isin":
          aValue = a.isin;
          bValue = b.isin;
          break;
        case "name":
          aValue = a.name;
          bValue = b.name;
          break;
        case "coupon":
          aValue = a.coupon;
          bValue = b.coupon;
          break;
        case "maturity":
          aValue = new Date(a.maturity).getTime();
          bValue = new Date(b.maturity).getTime();
          break;
        case "bid":
          aValue = a.quote.bid;
          bValue = b.quote.bid;
          break;
        case "ask":
          aValue = a.quote.ask;
          bValue = b.quote.ask;
          break;
        case "spread":
          aValue = a.quote.spread;
          bValue = b.quote.spread;
          break;
        case "status":
          aValue = a.quote.status;
          bValue = b.quote.status;
          break;
        default:
          return 0;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      const numA = Number(aValue);
      const numB = Number(bValue);
      return sortDirection === "asc" ? numA - numB : numB - numA;
    });
  }, [bonds, sortColumn, sortDirection]);

  // Virtualized bonds (for performance)
  const visibleBonds = useMemo(() => {
    return sortedBonds.slice(visibleRange.start, visibleRange.end);
  }, [sortedBonds, visibleRange]);

  // Grid navigation
  const {
    position,
    isActive,
    moveUp,
    moveDown,
    moveLeft,
    moveRight,
    moveTo,
    activate,
    deactivate,
  } = useGridNavigation({
    rowCount: sortedBonds.length,
    colCount: MATRIX_COLUMNS.length,
    onCellSelect: (pos) => {
      const bond = sortedBonds[pos.row];
      if (bond) {
        onBondSelect(bond);
      }
    },
  });

  // Handle keyboard shortcuts
  const handleShortcut = useCallback(
    (action: ShortcutAction) => {
      const currentBond = sortedBonds[position.row];
      if (
        !currentBond &&
        action !== "NAVIGATE_UP" &&
        action !== "NAVIGATE_DOWN"
      ) {
        return;
      }

      switch (action) {
        case "BUY":
          if (currentBond) onBuy(currentBond);
          break;
        case "SELL":
          if (currentBond) onSell(currentBond);
          break;
        case "RFQ":
          if (currentBond) onRFQ(currentBond);
          break;
        case "MID_MATCH":
          if (currentBond) onMidMatch(currentBond);
          break;
        case "NAVIGATE_UP":
          moveUp();
          break;
        case "NAVIGATE_DOWN":
          moveDown();
          break;
        case "NAVIGATE_LEFT":
          moveLeft();
          break;
        case "NAVIGATE_RIGHT":
          moveRight();
          break;
        case "CONFIRM":
          if (currentBond) {
            const col = MATRIX_COLUMNS[position.col];
            if (col.id === "bid") onBuy(currentBond);
            else if (col.id === "ask") onSell(currentBond);
          }
          break;
      }
    },
    [
      sortedBonds,
      position,
      onBuy,
      onSell,
      onRFQ,
      onMidMatch,
      moveUp,
      moveDown,
      moveLeft,
      moveRight,
    ]
  );

  useKeyboardShortcuts(handleShortcut, { enabled: isActive });

  // Handle scroll for virtualization
  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const target = e.target as HTMLDivElement;
      const rowHeight = 40;
      const buffer = 10;
      const start = Math.max(
        0,
        Math.floor(target.scrollTop / rowHeight) - buffer
      );
      const visibleCount =
        Math.ceil(target.clientHeight / rowHeight) + buffer * 2;
      const end = Math.min(sortedBonds.length, start + visibleCount);
      setVisibleRange({ start, end });
    },
    [sortedBonds.length]
  );

  // Handle sort
  const handleSort = useCallback(
    (column: MatrixColumnType) => {
      if (sortColumn === column) {
        setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortColumn(column);
        setSortDirection("asc");
      }
    },
    [sortColumn]
  );

  // Handle cell click
  const handleCellClick = useCallback(
    (rowIndex: number, colIndex: number) => {
      moveTo({ row: rowIndex, col: colIndex });
      activate();
    },
    [moveTo, activate]
  );

  // Handle cell double click
  const handleCellDoubleClick = useCallback(
    (bond: BondWithQuote, column: MatrixColumnType) => {
      if (column === "bid") {
        onBuy(bond);
      } else if (column === "ask") {
        onSell(bond);
      } else {
        onBondSelect(bond);
      }
    },
    [onBuy, onSell, onBondSelect]
  );

  // Scroll selected row into view
  useEffect(() => {
    if (containerRef.current && isActive) {
      const rowHeight = 40;
      const scrollTop = containerRef.current.scrollTop;
      const viewHeight = containerRef.current.clientHeight;
      const rowTop = position.row * rowHeight;

      if (rowTop < scrollTop) {
        containerRef.current.scrollTop = rowTop;
      } else if (rowTop + rowHeight > scrollTop + viewHeight - 44) {
        containerRef.current.scrollTop = rowTop - viewHeight + rowHeight + 44;
      }
    }
  }, [position.row, isActive]);

  return (
    <div
      ref={containerRef}
      role="grid"
      tabIndex={0}
      onFocus={activate}
      onBlur={deactivate}
      onScroll={handleScroll}
      className={cn(
        "relative h-full overflow-auto custom-scrollbar",
        "bg-gradient-to-b from-[#08080a] to-[#050506]",
        "border border-border/50 rounded-lg",
        "shadow-2xl shadow-black/40",
        className
      )}
    >
      {/* Fixed Header */}
      <MatrixHeader
        columns={MATRIX_COLUMNS}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      {/* Virtual spacer for rows before visible range */}
      <div style={{ height: visibleRange.start * 40 }} />

      {/* Visible Rows */}
      <div role="rowgroup">
        {visibleBonds.map((bond, visibleIndex) => {
          const actualIndex = visibleRange.start + visibleIndex;
          const isSelected = bond.id === selectedBondId;
          const isRowFocused = isActive && position.row === actualIndex;

          return (
            <div
              key={bond.id}
              role="row"
              className={cn(
                "flex border-b border-border/20 transition-all duration-75",
                isSelected && "bg-primary/5 border-l-2 border-l-primary",
                isRowFocused && !isSelected && "bg-accent/40",
                !isSelected && !isRowFocused && "hover:bg-accent/30",
                actualIndex % 2 === 0 ? "bg-transparent" : "bg-white/[0.01]"
              )}
            >
              {MATRIX_COLUMNS.map((column, colIndex) => (
                <div key={column.id} className={column.width}>
                  <MatrixCell
                    bond={bond}
                    column={column.id}
                    isSelected={isSelected}
                    isFocused={
                      isActive &&
                      position.row === actualIndex &&
                      position.col === colIndex
                    }
                    onClick={() => handleCellClick(actualIndex, colIndex)}
                    onDoubleClick={() => handleCellDoubleClick(bond, column.id)}
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Virtual spacer for rows after visible range */}
      <div style={{ height: (sortedBonds.length - visibleRange.end) * 40 }} />

      {/* Empty state */}
      {sortedBonds.length === 0 && (
        <div className="flex flex-col items-center justify-center h-48 text-muted-foreground gap-2">
          <span className="text-lg">No bonds available</span>
          <span className="text-sm">Try adjusting your search or filters</span>
        </div>
      )}
    </div>
  );
}
