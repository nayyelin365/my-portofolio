"use client";

import { useEffect, useRef } from "react";

const COUNT = 200;
/** Warm wood and cool shirt tones from the photo, plus Flutter sky. */
const COLORS = ["#c98a55", "#a8784f", "#e0b07a", "#9fb4c8", "#54c5f8"];
const REACH = 110;

type Grain = { x: number; y: number; vx: number; vy: number; drift: number; size: number; phase: number; color: string; alpha: number };

/**
 * A few grains loosen from the photo's edge and drift left behind the text,
 * fading out long before they reach it. The pointer brushes them aside.
 * Desktop only, still for reduced motion, and paused when off screen.
 */
export function HeroDrift({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current!;
    const context = surface.getContext("2d");
    const wide = matchMedia("(min-width: 1024px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    if (!context || still.matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: -1e4, y: -1e4 };
    const grains: Grain[] = [];

    const spawn = (grain: Grain, anywhere: boolean) => {
      // Most grains start near the photo; the drift carries them left.
      grain.x = anywhere ? width * (0.35 + 0.65 * Math.random() ** 0.6) : width + Math.random() * 40;
      grain.y = Math.random() * height;
      grain.vx = 0;
      grain.vy = 0;
      grain.drift = 0.12 + Math.random() * 0.3;
      grain.size = 1.5 + Math.random() * 2;
      grain.phase = Math.random() * Math.PI * 2;
      grain.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      grain.alpha = 0.25 + Math.random() * 0.45;
    };

    const resize = () => {
      const box = surface.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio, 2);
      width = box.width;
      height = box.height;
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      grains.length = 0;
      for (let i = 0; i < COUNT; i++) {
        const grain = {} as Grain;
        spawn(grain, true);
        grains.push(grain);
      }
    };

    const tick = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const g of grains) {
        const dx = g.x - pointer.x;
        const dy = g.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < REACH && distance > 0.1) {
          const force = (1 - distance / REACH) ** 2 * 1.4;
          g.vx += (dx / distance) * force;
          g.vy += (dy / distance) * force;
        }
        g.vx *= 0.92;
        g.vy *= 0.92;
        g.x += g.vx - g.drift;
        g.y += g.vy + Math.sin(time / 1400 + g.phase) * 0.12;
        if (g.x < width * 0.2 || g.y < -10 || g.y > height + 10) spawn(g, false);

        // Fade in at the photo edge, out well before the text.
        const along = (g.x - width * 0.2) / (width * 0.8);
        const fade = Math.min(1, Math.max(0, along)) ** 1.8 * Math.min(1, (width + 40 - g.x) / 60);
        context.globalAlpha = g.alpha * fade;
        context.fillStyle = g.color;
        context.fillRect(g.x, g.y, g.size, g.size);
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (visible && wide.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const listeners = new AbortController();
    const { signal } = listeners;
    addEventListener(
      "pointermove",
      (e) => {
        const box = surface.getBoundingClientRect();
        pointer.x = e.clientX - box.left;
        pointer.y = e.clientY - box.top;
      },
      { signal, passive: true },
    );
    document.addEventListener("pointerleave", () => ((pointer.x = -1e4), (pointer.y = -1e4)), { signal });
    document.addEventListener("visibilitychange", start, { signal });
    wide.addEventListener("change", () => (resize(), start()), { signal });
    const sizer = new ResizeObserver(() => {
      resize();
      start();
    });
    sizer.observe(surface);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    watcher.observe(surface);

    return () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      sizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
