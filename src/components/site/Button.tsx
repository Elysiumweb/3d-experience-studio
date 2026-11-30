import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-display uppercase tracking-[0.2em] transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "clip-blade-sm bg-gold text-primary-foreground font-bold hover:-translate-y-0.5 hover:shadow-[0_0_26px_oklch(0.845_0.098_96/0.5)]",
        frame:
          "clip-blade-sm border border-primary/50 bg-background/40 text-foreground backdrop-blur-md hover:border-primary hover:bg-primary/10 hover:text-primary",
        outline:
          "clip-blade-sm border border-border text-muted-foreground hover:border-primary/60 hover:text-primary hover:bg-primary/5",
        ghost: "text-muted-foreground hover:text-primary hover:bg-primary/5",
        discord:
          "clip-blade-sm border border-discord/50 bg-discord/15 text-foreground hover:bg-discord/25 hover:border-discord",
      },
      size: {
        sm: "px-4 py-2 text-[0.68rem]",
        md: "px-6 py-3 text-xs",
        lg: "px-8 py-4 text-xs font-bold",
        xl: "px-9 py-4 text-sm font-bold",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  }
);
Button.displayName = "Button";