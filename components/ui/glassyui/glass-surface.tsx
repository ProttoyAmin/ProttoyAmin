import * as React from "react";
import { cn } from "@/lib/cn";

type GlassSurfaceProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Controls the amount of frost while keeping content contrast high. */
  strength?: "subtle" | "standard" | "prominent";
  interactive?: boolean;
};

/** A lightweight, locally maintained Glassy UI-inspired frosted surface. */
export const GlassSurface = React.forwardRef<HTMLDivElement, GlassSurfaceProps>(
  ({ className, strength = "standard", interactive = false, ...props }, ref) => (
    <div
      ref={ref}
      data-glass-surface={strength}
      data-interactive={interactive || undefined}
      className={cn("glassy-surface", className)}
      {...props}
    />
  ),
);
GlassSurface.displayName = "GlassSurface";
