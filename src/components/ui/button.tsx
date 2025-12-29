import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary/30 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-primary via-primary to-primary/90 text-primary-foreground font-semibold rounded-md border border-primary/80 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:brightness-110",
        destructive:
          "bg-gradient-to-b from-destructive to-destructive/90 text-white font-semibold rounded-md border border-destructive/80 shadow-lg shadow-destructive/20 hover:shadow-xl hover:shadow-destructive/30 hover:brightness-110",
        outline:
          "border border-border bg-transparent hover:bg-accent hover:border-accent-foreground/20 rounded-md",
        secondary:
          "bg-gradient-to-b from-secondary to-secondary/80 text-secondary-foreground rounded-md border border-border hover:border-border/80 hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground rounded-md",
        link: "text-primary underline-offset-4 hover:underline",
        // Trading-specific premium variants
        buy: "bg-gradient-to-b from-buy via-buy to-buy/85 text-black font-bold rounded-md border border-buy/80 shadow-lg shadow-buy/25 hover:shadow-xl hover:shadow-buy/40 hover:brightness-110 uppercase tracking-wide",
        sell: "bg-gradient-to-b from-sell via-sell to-sell/85 text-white font-bold rounded-md border border-sell/80 shadow-lg shadow-sell/25 hover:shadow-xl hover:shadow-sell/40 hover:brightness-110 uppercase tracking-wide",
        "buy-outline":
          "border-2 border-buy text-buy bg-buy-muted hover:bg-buy hover:text-black rounded-md font-semibold transition-colors",
        "sell-outline":
          "border-2 border-sell text-sell bg-sell-muted hover:bg-sell hover:text-white rounded-md font-semibold transition-colors",
        terminal:
          "bg-muted text-foreground font-mono text-xs rounded border border-border hover:bg-accent hover:border-primary/50",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-6 text-base",
        xl: "h-12 px-8 text-base font-semibold",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
