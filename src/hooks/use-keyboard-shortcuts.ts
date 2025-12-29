"use client";

import { useEffect, useCallback, useRef } from "react";

export type ShortcutAction =
  | "BUY"
  | "SELL"
  | "RFQ"
  | "MID_MATCH"
  | "NAVIGATE_UP"
  | "NAVIGATE_DOWN"
  | "NAVIGATE_LEFT"
  | "NAVIGATE_RIGHT"
  | "CONFIRM"
  | "CANCEL"
  | "SIZE_10M"
  | "SIZE_50M"
  | "SIZE_100M"
  | "TOGGLE_HELP"
  | "FOCUS_SEARCH"
  | "REFRESH";

export interface Shortcut {
  key: string;
  action: ShortcutAction;
  description: string;
  modifiers?: {
    shift?: boolean;
    ctrl?: boolean;
    alt?: boolean;
    meta?: boolean;
  };
  category: "trading" | "navigation" | "size" | "general";
}

// All available keyboard shortcuts
export const KEYBOARD_SHORTCUTS: Shortcut[] = [
  // Trading actions
  {
    key: "b",
    action: "BUY",
    description: "Buy selected bond",
    category: "trading",
  },
  {
    key: "s",
    action: "SELL",
    description: "Sell selected bond",
    category: "trading",
  },
  {
    key: "r",
    action: "RFQ",
    description: "Request for Quote",
    category: "trading",
  },
  {
    key: "m",
    action: "MID_MATCH",
    description: "Mid-Match",
    category: "trading",
  },

  // Navigation
  {
    key: "ArrowUp",
    action: "NAVIGATE_UP",
    description: "Move up",
    category: "navigation",
  },
  {
    key: "ArrowDown",
    action: "NAVIGATE_DOWN",
    description: "Move down",
    category: "navigation",
  },
  {
    key: "ArrowLeft",
    action: "NAVIGATE_LEFT",
    description: "Move left",
    category: "navigation",
  },
  {
    key: "ArrowRight",
    action: "NAVIGATE_RIGHT",
    description: "Move right",
    category: "navigation",
  },
  {
    key: "Enter",
    action: "CONFIRM",
    description: "Confirm action",
    category: "navigation",
  },
  {
    key: "Escape",
    action: "CANCEL",
    description: "Cancel / Close",
    category: "navigation",
  },

  // Size presets
  {
    key: "1",
    action: "SIZE_10M",
    description: "10MM size preset",
    modifiers: { shift: true },
    category: "size",
  },
  {
    key: "2",
    action: "SIZE_50M",
    description: "50MM size preset",
    modifiers: { shift: true },
    category: "size",
  },
  {
    key: "3",
    action: "SIZE_100M",
    description: "100MM size preset",
    modifiers: { shift: true },
    category: "size",
  },

  // General
  {
    key: "?",
    action: "TOGGLE_HELP",
    description: "Show keyboard shortcuts",
    modifiers: { shift: true },
    category: "general",
  },
  {
    key: "/",
    action: "FOCUS_SEARCH",
    description: "Focus search",
    category: "general",
  },
  {
    key: "r",
    action: "REFRESH",
    description: "Refresh data",
    modifiers: { ctrl: true },
    category: "general",
  },
];

export type ShortcutHandler = (
  action: ShortcutAction,
  event: KeyboardEvent
) => void;

interface UseKeyboardShortcutsOptions {
  enabled?: boolean;
  preventDefault?: boolean;
  ignoreInputs?: boolean;
}

export function useKeyboardShortcuts(
  handler: ShortcutHandler,
  options: UseKeyboardShortcutsOptions = {}
) {
  const {
    enabled = true,
    preventDefault = true,
    ignoreInputs = true,
  } = options;

  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Ignore if typing in input/textarea
      if (ignoreInputs) {
        const target = event.target as HTMLElement;
        if (
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      // Find matching shortcut
      const shortcut = KEYBOARD_SHORTCUTS.find((s) => {
        if (s.key.toLowerCase() !== event.key.toLowerCase()) return false;

        const modifiers = s.modifiers || {};
        if (modifiers.shift && !event.shiftKey) return false;
        if (modifiers.ctrl && !event.ctrlKey) return false;
        if (modifiers.alt && !event.altKey) return false;
        if (modifiers.meta && !event.metaKey) return false;

        // If shortcut has no modifiers, make sure none are pressed (except for arrow keys)
        if (
          !modifiers.shift &&
          !modifiers.ctrl &&
          !modifiers.alt &&
          !modifiers.meta
        ) {
          if (
            !s.key.startsWith("Arrow") &&
            s.key !== "Enter" &&
            s.key !== "Escape"
          ) {
            if (
              event.shiftKey ||
              event.ctrlKey ||
              event.altKey ||
              event.metaKey
            ) {
              return false;
            }
          }
        }

        return true;
      });

      if (shortcut) {
        if (preventDefault) {
          event.preventDefault();
        }
        handlerRef.current(shortcut.action, event);
      }
    },
    [enabled, preventDefault, ignoreInputs]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}

// Get shortcuts by category
export function getShortcutsByCategory(
  category: Shortcut["category"]
): Shortcut[] {
  return KEYBOARD_SHORTCUTS.filter((s) => s.category === category);
}

// Format shortcut key for display
export function formatShortcutKey(shortcut: Shortcut): string {
  const parts: string[] = [];

  if (shortcut.modifiers?.ctrl) parts.push("Ctrl");
  if (shortcut.modifiers?.alt) parts.push("Alt");
  if (shortcut.modifiers?.shift) parts.push("Shift");
  if (shortcut.modifiers?.meta) parts.push("⌘");

  let key = shortcut.key;
  if (key === "ArrowUp") key = "↑";
  else if (key === "ArrowDown") key = "↓";
  else if (key === "ArrowLeft") key = "←";
  else if (key === "ArrowRight") key = "→";
  else if (key === "Escape") key = "Esc";
  else key = key.toUpperCase();

  parts.push(key);

  return parts.join(" + ");
}
