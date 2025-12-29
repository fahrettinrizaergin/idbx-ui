"use client";

import { useState, useCallback, useEffect } from "react";

export interface GridPosition {
  row: number;
  col: number;
}

interface UseGridNavigationOptions {
  rowCount: number;
  colCount: number;
  initialPosition?: GridPosition;
  onCellSelect?: (position: GridPosition) => void;
  wrapAround?: boolean;
}

export function useGridNavigation(options: UseGridNavigationOptions) {
  const {
    rowCount,
    colCount,
    initialPosition = { row: 0, col: 0 },
    onCellSelect,
    wrapAround = false,
  } = options;

  const [position, setPosition] = useState<GridPosition>(initialPosition);
  const [isActive, setIsActive] = useState(false);

  // Clamp position to valid range
  const clampPosition = useCallback(
    (pos: GridPosition): GridPosition => {
      let { row, col } = pos;

      if (wrapAround) {
        if (row < 0) row = rowCount - 1;
        if (row >= rowCount) row = 0;
        if (col < 0) col = colCount - 1;
        if (col >= colCount) col = 0;
      } else {
        row = Math.max(0, Math.min(rowCount - 1, row));
        col = Math.max(0, Math.min(colCount - 1, col));
      }

      return { row, col };
    },
    [rowCount, colCount, wrapAround]
  );

  const moveUp = useCallback(() => {
    setPosition((prev) => clampPosition({ ...prev, row: prev.row - 1 }));
  }, [clampPosition]);

  const moveDown = useCallback(() => {
    setPosition((prev) => clampPosition({ ...prev, row: prev.row + 1 }));
  }, [clampPosition]);

  const moveLeft = useCallback(() => {
    setPosition((prev) => clampPosition({ ...prev, col: prev.col - 1 }));
  }, [clampPosition]);

  const moveRight = useCallback(() => {
    setPosition((prev) => clampPosition({ ...prev, col: prev.col + 1 }));
  }, [clampPosition]);

  const moveTo = useCallback(
    (newPosition: GridPosition) => {
      setPosition(clampPosition(newPosition));
    },
    [clampPosition]
  );

  const moveToRow = useCallback(
    (row: number) => {
      setPosition((prev) => clampPosition({ ...prev, row }));
    },
    [clampPosition]
  );

  const moveToCol = useCallback(
    (col: number) => {
      setPosition((prev) => clampPosition({ ...prev, col }));
    },
    [clampPosition]
  );

  const activate = useCallback(() => {
    setIsActive(true);
  }, []);

  const deactivate = useCallback(() => {
    setIsActive(false);
  }, []);

  // Notify when position changes
  useEffect(() => {
    if (onCellSelect && isActive) {
      onCellSelect(position);
    }
  }, [position, onCellSelect, isActive]);

  // Reset position if row/col count changes
  useEffect(() => {
    setPosition((prev) => clampPosition(prev));
  }, [rowCount, colCount, clampPosition]);

  return {
    position,
    isActive,
    moveUp,
    moveDown,
    moveLeft,
    moveRight,
    moveTo,
    moveToRow,
    moveToCol,
    activate,
    deactivate,
  };
}
