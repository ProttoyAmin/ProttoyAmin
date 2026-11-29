"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type TabItem = { id: string; label: string; href: string };

/** In-page glass tabs with a single spring-like lozenge that tracks selection. */
export function GooeyTabs({
  items,
  active,
  className,
}: {
  items: TabItem[];
  active: string;
  className?: string;
}) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = React.useState({ x: 0, width: 0, ready: false });

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const selected = list.querySelector<HTMLElement>(
        `[data-tab-id="${CSS.escape(active)}"]`,
      );
      if (!selected) return;
      const listRect = list.getBoundingClientRect();
      const tabRect = selected.getBoundingClientRect();
      setIndicator({
        x: tabRect.left - listRect.left,
        width: tabRect.width,
        ready: true,
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.querySelectorAll("[data-tab-id]").forEach((tab) => observer.observe(tab));
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [active, items]);

  return (
    <div
      ref={listRef}
      className={cn("glassy-tabs", className)}
      role="navigation"
      aria-label="Portfolio sections"
    >
      <span
        className="glassy-tabs-indicator"
        aria-hidden="true"
        style={{
          width: indicator.width || undefined,
          transform: `translateX(${indicator.x}px)`,
          opacity: indicator.ready ? 1 : 0,
        }}
      />
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          data-tab-id={item.id}
          aria-current={active === item.id ? "location" : undefined}
          className={cn("glassy-tab", active === item.id && "is-active")}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
