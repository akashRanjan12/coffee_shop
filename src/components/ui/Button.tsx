import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-latte focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-latte text-espresso shadow-md hover:scale-105 hover:bg-latte/90 hover:shadow-lg":
              variant === "primary",
            "bg-espresso text-cream hover:bg-espresso/90 dark:bg-cream dark:text-espresso":
              variant === "secondary",
            "border-2 border-espresso bg-transparent text-espresso hover:bg-espresso/5 dark:border-cream dark:text-cream dark:hover:bg-cream/10":
              variant === "outline",
            "bg-transparent text-espresso hover:bg-espresso/5 dark:text-cream dark:hover:bg-cream/10":
              variant === "ghost",
            "px-4 py-2 text-sm": size === "sm",
            "px-6 py-3 text-base": size === "md",
            "px-8 py-4 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
