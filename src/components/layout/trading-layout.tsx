"use client";

import { useState, useCallback } from "react";
import { NavBar } from "./nav-bar";
import { StatusBar } from "./status-bar";
import { KeyboardShortcutsHelp } from "@/components/trading/common/keyboard-shortcuts-help";
import {
  useKeyboardShortcuts,
  ShortcutAction,
} from "@/hooks/use-keyboard-shortcuts";

interface TradingLayoutProps {
  children: React.ReactNode;
  bondCount?: number;
  lastUpdate?: Date | null;
}

export function TradingLayout({
  children,
  bondCount = 0,
  lastUpdate = null,
}: TradingLayoutProps) {
  const [showShortcuts, setShowShortcuts] = useState(false);

  const handleShortcut = useCallback((action: ShortcutAction) => {
    if (action === "TOGGLE_HELP") {
      setShowShortcuts((prev) => !prev);
    }
  }, []);

  useKeyboardShortcuts(handleShortcut);

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Navigation */}
      <NavBar onShowShortcuts={() => setShowShortcuts(true)} />

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">{children}</main>

      {/* Status Bar */}
      <StatusBar
        bondCount={bondCount}
        lastUpdate={lastUpdate}
        isConnected={true}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsHelp
        open={showShortcuts}
        onOpenChange={setShowShortcuts}
      />
    </div>
  );
}
