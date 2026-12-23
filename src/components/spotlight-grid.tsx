"use client";

import type { PointerEvent, ReactNode } from "react";

/**
 * A grid whose cards light up in Flutter blue around the pointer. The glow
 * spills over neighbouring cards too, so the grid reads as one surface.
 */
export function SpotlightGrid({ className, children }: { className: string; children: ReactNode }) {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    for (const card of e.currentTarget.children as HTMLCollectionOf<HTMLElement>) {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - box.left}px`);
      card.style.setProperty("--y", `${e.clientY - box.top}px`);
    }
  }

  return (
    <div onPointerMove={move} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
