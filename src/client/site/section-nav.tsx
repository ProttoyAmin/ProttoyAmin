"use client";

import * as React from "react";
import { GlassSurface } from "../../../components/ui/glassyui/glass-surface";
import { GooeyTabs } from "../../../components/ui/glassyui/gooey-tabs";
import { useTheme } from "@/client/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "@/components/ui/icons";
import { SITE_SECTIONS } from "@/lib/constants";

/** A compact in-page dock placed after the hero, rather than a top banner. */
export function SectionNav() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = React.useState("home");

  React.useEffect(() => {
    const elements = SITE_SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (item): item is HTMLElement => Boolean(item),
    );
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current?.target.id) setActive(current.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.15, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-nav-dock sticky top-3 z-40 mx-auto -mt-2 mb-4 w-fit max-w-[calc(100%-2rem)]">
      <GlassSurface strength="standard" className="site-nav-glass">
        <div className="flex items-center gap-1.5 p-1.5">
          <a
            href="#home"
            aria-label="Prottoy Amin home"
            className="site-nav-brand grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
          >
            PA
          </a>
          <GooeyTabs
            active={active}
            items={SITE_SECTIONS.slice(1).map((section) => ({
              id: section.id,
              label: section.label,
              href: `#${section.id}`,
            }))}
          />
          <a href="/admin" className="site-nav-admin hidden shrink-0 sm:inline-flex">
            Admin
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 rounded-full"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </GlassSurface>
    </div>
  );
}
