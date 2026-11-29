import * as React from "react";
import { cn } from "@/lib/cn";

type GlassButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "ghost";
};

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = "soft", ...props }, ref) => (
    <button
      ref={ref}
      data-glass-button={variant}
      className={cn("glassy-button", className)}
      {...props}
    />
  ),
);
GlassButton.displayName = "GlassButton";
