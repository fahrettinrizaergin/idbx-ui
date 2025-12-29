"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  KEYBOARD_SHORTCUTS,
  getShortcutsByCategory,
  formatShortcutKey,
} from "@/hooks/use-keyboard-shortcuts";
import { Separator } from "@/components/ui/separator";

interface KeyboardShortcutsHelpProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function KeyboardShortcutsHelp({
  open,
  onOpenChange,
}: KeyboardShortcutsHelpProps) {
  const categories = [
    { id: "trading", label: "Trading Actions" },
    { id: "navigation", label: "Navigation" },
    { id: "size", label: "Size Presets" },
    { id: "general", label: "General" },
  ] as const;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Keyboard Shortcuts
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {categories.map((category) => {
            const shortcuts = getShortcutsByCategory(category.id);
            if (shortcuts.length === 0) return null;

            return (
              <div key={category.id}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {category.label}
                </h4>
                <div className="space-y-1">
                  {shortcuts.map((shortcut) => (
                    <div
                      key={shortcut.action}
                      className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-accent"
                    >
                      <span className="text-sm text-foreground">
                        {shortcut.description}
                      </span>
                      <kbd className="px-2 py-0.5 text-xs font-mono bg-muted text-muted-foreground rounded border border-border">
                        {formatShortcutKey(shortcut)}
                      </kbd>
                    </div>
                  ))}
                </div>
                <Separator className="mt-3" />
              </div>
            );
          })}
        </div>

        <div className="text-xs text-muted-foreground text-center mt-2">
          Press{" "}
          <kbd className="px-1 py-0.5 bg-muted rounded text-[10px]">
            Shift + ?
          </kbd>{" "}
          to toggle this dialog
        </div>
      </DialogContent>
    </Dialog>
  );
}
