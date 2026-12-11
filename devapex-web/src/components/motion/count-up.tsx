"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { tween } from "./tween";

/**
 * Renders the final number on the server (so it is correct without JavaScript
 * and for search engines), then counts up from zero when scrolled into view.
 */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = `0${suffix}`;
      return;
    }
    return tween(0, value, 1600, (v) => {
      el.textContent = `${Math.round(v)}${suffix}`;
    });
  }, [inView, value, suffix, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {value}
      {suffix}
    </span>
  );
}
