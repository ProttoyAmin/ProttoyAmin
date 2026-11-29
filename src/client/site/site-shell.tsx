"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SVGFilters } from "react-glassy";
import * as React from "react";

import { Sparkles } from "@/components/ui/icons";

type GlassIntensity = "soft" | "balanced" | "luminous";

/**
 * Public-site presentation boundary. Keep public glass treatments scoped here
 * so the owner admin remains crisp and conventional.
 */
export function SiteShell({
  children,
  glassIntensity = "balanced",
}: {
  children: React.ReactNode;
  glassIntensity?: GlassIntensity;
}) {
  const [ready, setReady] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    let revealTimer: ReturnType<typeof setTimeout> | undefined;

    let cancelled = false;

    const reveal = () => {
      if (cancelled || revealTimer) return;
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      void Promise.race([
        fontsReady,
        new Promise<void>((resolve) => setTimeout(resolve, 650)),
      ]).then(() => {
        revealTimer = setTimeout(
          () => {
            if (!cancelled) setReady(true);
          },
          reduceMotion ? 0 : 180,
        );
      });
    };

    if (document.readyState === "complete") reveal();
    else window.addEventListener("load", reveal, { once: true });

    // Do not hold the page hostage if a remote asset never finishes loading.
    const fallbackTimer = setTimeout(() => setReady(true), 2400);

    return () => {
      cancelled = true;
      window.removeEventListener("load", reveal);
      if (revealTimer) clearTimeout(revealTimer);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [reduceMotion]);

  return (
    <div className="site-glass-shell" data-glass={glassIntensity}>
      <SVGFilters>
        <SVGFilters.DefaultFilters />
      </SVGFilters>
      <div className={`site-reveal-content${ready ? " site-reveal-ready" : ""}`}>
        {children}
      </div>
      <AnimatePresence>
        {!ready ? (
          <motion.div
            key="site-entry-screen"
            className="site-entry-screen"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{
              duration: reduceMotion ? 0.12 : 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="Loading portfolio"
            role="status"
          >
            <div className="site-entry-mark" aria-hidden="true">
              <span className="site-entry-orbit site-entry-orbit-one" />
              <span className="site-entry-orbit site-entry-orbit-two" />
              <span className="site-entry-icon">
                {/* Replace this component when a custom brand mark is ready. */}
                <Sparkles className="h-7 w-7" />
              </span>
            </div>
            <span className="sr-only">Loading portfolio</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
