"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import profile from "../../public/profile.jpeg";
import { createParticlePhoto, type ParticlePhoto } from "./particle-photo";

/**
 * Dragging over the photo pushes its grains around; a tap sends a wave through
 * them that switches the photo between colour and black and white.
 */
export function HeroPhoto() {
  const root = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const particles = useRef<ParticlePhoto>(null);
  const [ready, setReady] = useState(false);
  const [grey, setGrey] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const button = root.current!;
    const surface = canvas.current!;
    const listeners = new AbortController();
    const { signal } = listeners;

    // decode() also covers an image that finished loading before hydration.
    image.current!.decode().then(
      () => {
        if (signal.aborted) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        particles.current = createParticlePhoto(surface, image.current!, still);
        setReady(particles.current !== null);
      },
      () => {}, // The plain image stays in place.
    );

    const push = (clientX: number, clientY: number) => {
      const box = button.getBoundingClientRect();
      particles.current?.push(clientX - box.left, clientY - box.top);
    };
    const release = () => particles.current?.release();
    // Touch events keep firing while the page scrolls, where pointer events are
    // cancelled, so a vertical swipe pushes the grains too.
    const touch = (e: TouchEvent) => push(e.touches[0].clientX, e.touches[0].clientY);
    const options = { signal, passive: true };
    button.addEventListener("touchstart", touch, options);
    button.addEventListener("touchmove", touch, options);
    button.addEventListener("touchend", release, options);
    button.addEventListener("touchcancel", release, options);
    button.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "touch") push(e.clientX, e.clientY);
      },
      options,
    );
    button.addEventListener("pointerleave", release, options);
    surface.addEventListener("webglcontextlost", () => setReady(false), { signal });

    return () => {
      listeners.abort();
      particles.current?.destroy();
      particles.current = null;
    };
  }, []);

  function toggle(e: MouseEvent) {
    const box = root.current!.getBoundingClientRect();
    // Keyboard activation has no pointer position, so start from the middle.
    const keyboard = e.detail === 0;
    const x = keyboard ? box.width / 2 : e.clientX - box.left;
    const y = keyboard ? box.height / 2 : e.clientY - box.top;
    particles.current?.wave(x, y, grey);
    setGrey(!grey);
    setTouched(true);
  }

  return (
    <button
      ref={root}
      type="button"
      aria-pressed={grey}
      aria-label="Photo of Nay Ye Lin working on a laptop. Show it in black and white"
      onClick={toggle}
      className="absolute inset-0 size-full cursor-pointer touch-pan-y overflow-hidden -outline-offset-8 select-none [-webkit-touch-callout:none]"
    >
      <Image
        ref={image}
        src={profile}
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 48vw, 100vw"
        draggable={false}
        className={`object-cover object-[50%_88%] mask-t-from-75% mask-t-to-100% lg:mask-t-from-100% lg:mask-l-from-65% lg:mask-l-to-100% ${grey ? "grayscale" : ""} ${ready ? "invisible" : ""}`}
      />
      <canvas ref={canvas} className={`absolute inset-0 size-full ${ready ? "" : "invisible"}`} />
      <span
        className={`absolute right-5 bottom-5 rounded-full bg-black px-5 py-2.5 font-semibold text-white transition-opacity duration-500 ${
          touched ? "opacity-0" : ""
        }`}
      >
        Touch the photo
      </span>
    </button>
  );
}
