"use client";

import Link from "next/link";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

function track(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
}

const MAX_TILT = 5; // degrees

function tiltTo(e: PointerEvent<HTMLElement>) {
  track(e);
  if (e.pointerType !== "mouse") return; // touch and pen: glow only, no tilt
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-py * MAX_TILT * 2).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * MAX_TILT * 2).toFixed(2)}deg`);
}

function tiltReset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

/**
 * Card link with a border glow that follows the cursor (see .glow-card).
 * With `tilt`, the card also leans toward the mouse in 3D (see .tilt; off for reduced motion).
 */
export function SpotlightLink({
  href,
  className = "",
  tilt = false,
  children,
}: {
  href: string;
  className?: string;
  tilt?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onPointerMove={tilt ? tiltTo : track}
      onPointerLeave={tilt ? tiltReset : undefined}
      className={`glow-card ${tilt ? "tilt " : ""}${className}`}
    >
      {children}
    </Link>
  );
}

/**
 * Soft light that follows the cursor across a dark section. Place it inside a
 * `relative` parent; it listens on that parent so content above it stays clickable.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;
    let frame = 0;
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect();
        layer.style.setProperty("--x", `${e.clientX - r.left}px`);
        layer.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden className="spotlight" />;
}
