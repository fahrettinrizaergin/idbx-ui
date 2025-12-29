"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Grid3X3,
  FileText,
  Target,
  Crosshair,
  ClipboardList,
  Keyboard,
  Settings,
  Zap,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { href: "/trading", label: "Trading", icon: BarChart3, shortcut: "T" },
  { href: "/matrix", label: "Matrix", icon: Grid3X3, shortcut: "M" },
  { href: "/rfq", label: "RFQ", icon: FileText, shortcut: "R" },
  { href: "/market-axes", label: "Axes", icon: Target, shortcut: "A" },
  { href: "/mid-match", label: "Mid-Match", icon: Crosshair, shortcut: "X" },
  { href: "/blotter", label: "Blotter", icon: ClipboardList, shortcut: "B" },
];

interface NavBarProps {
  onShowShortcuts: () => void;
}

export function NavBar({ onShowShortcuts }: NavBarProps) {
  const pathname = usePathname();

  return (
    <TooltipProvider delayDuration={100}>
      <nav className="flex items-center h-11 px-3 bg-gradient-to-b from-[#0c0c0f] to-[#08080a] border-b border-border/50 shadow-lg">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-1.5 mr-6 group"
        >
          <div className="relative">
            <Zap className="h-5 w-5 text-primary" />
            <div className="absolute inset-0 blur-md bg-primary/30 group-hover:bg-primary/50 transition-colors" />
          </div>
          <div className="flex flex-col -space-y-0.5">
            <span className="text-sm font-bold tracking-tight text-foreground">
              FIXT
            </span>
            <span className="text-[8px] font-medium text-primary tracking-widest">
              TERMINAL
            </span>
          </div>
        </Link>

        {/* Divider */}
        <div className="w-px h-6 bg-border/50 mr-4" />

        {/* Main Navigation */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded transition-all duration-150",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <>
                        <div className="absolute inset-0 rounded bg-primary/10" />
                        <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full" />
                      </>
                    )}
                    <item.icon
                      className={cn(
                        "h-4 w-4 relative z-10",
                        isActive && "text-primary"
                      )}
                    />
                    <span className="hidden md:inline relative z-10">
                      {item.label}
                    </span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  {item.label}
                  <kbd className="ml-2 text-[10px] opacity-60">
                    {item.shortcut}
                  </kbd>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        {/* Right side actions */}
        <div className="ml-auto flex items-center gap-3">
          {/* Shortcuts */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onShowShortcuts}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded transition-colors"
              >
                <Keyboard className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Shortcuts</span>
                <kbd className="text-[9px]">?</kbd>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Keyboard Shortcuts (Shift + ?)
            </TooltipContent>
          </Tooltip>

          {/* Divider */}
          <div className="w-px h-5 bg-border/50" />

          {/* Settings */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/settings"
                className="flex items-center p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded transition-colors"
              >
                <Settings className="h-4 w-4" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="bottom">Settings</TooltipContent>
          </Tooltip>
        </div>
      </nav>
    </TooltipProvider>
  );
}
