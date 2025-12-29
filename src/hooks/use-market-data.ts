"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { BondWithQuote } from "@/types";
import { getMockBondsWithQuotes, simulatePriceUpdate } from "@/services/mock";

interface UseMarketDataOptions {
  updateInterval?: number;
  enabled?: boolean;
}

export function useMarketData(options: UseMarketDataOptions = {}) {
  const { updateInterval = 1000, enabled = true } = options;

  const [bonds, setBonds] = useState<BondWithQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initial data load
  useEffect(() => {
    const loadData = () => {
      const data = getMockBondsWithQuotes();
      setBonds(data);
      setIsLoading(false);
      setLastUpdate(new Date());
    };

    loadData();
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    if (!enabled || bonds.length === 0) return;

    intervalRef.current = setInterval(() => {
      setBonds((prevBonds) => {
        // Update random subset of bonds
        const updateCount = Math.floor(Math.random() * 10) + 1;
        const indicesToUpdate = new Set<number>();

        while (indicesToUpdate.size < updateCount) {
          indicesToUpdate.add(Math.floor(Math.random() * prevBonds.length));
        }

        return prevBonds.map((bond, index) => {
          if (indicesToUpdate.has(index)) {
            const updatedQuote = simulatePriceUpdate(bond.quote);
            return {
              ...bond,
              quote: updatedQuote,
              sizeBuckets: bond.sizeBuckets.map((bucket) => ({
                ...bucket,
                bid: updatedQuote.bid - (bucket.size / 100000000) * 0.02,
                ask: updatedQuote.ask + (bucket.size / 100000000) * 0.02,
              })),
            };
          }
          return bond;
        });
      });
      setLastUpdate(new Date());
    }, updateInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, updateInterval, bonds.length]);

  const refresh = useCallback(() => {
    setIsLoading(true);
    const data = getMockBondsWithQuotes();
    setBonds(data);
    setIsLoading(false);
    setLastUpdate(new Date());
  }, []);

  const getBondById = useCallback(
    (id: string) => bonds.find((b) => b.id === id),
    [bonds]
  );

  const getBondByIsin = useCallback(
    (isin: string) => bonds.find((b) => b.isin === isin),
    [bonds]
  );

  return {
    bonds,
    isLoading,
    lastUpdate,
    refresh,
    getBondById,
    getBondByIsin,
  };
}
