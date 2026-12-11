"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { tween } from "./tween";
import { CheckCircle2, Smartphone, TrendingUp } from "lucide-react";

// Illustrative data only: shows the kind of system DevApex builds, not real transactions.
const payments = [
  { label: "Chama contribution · Member 0142", amount: 2500, ref: "SLK4H7Q2P1" },
  { label: "School fees · Grade 6", amount: 12000, ref: "SLK5J2M8R4" },
  { label: "Parking · Bay B-12", amount: 200, ref: "SLK6A9C3T7" },
  { label: "Online order #1048", amount: 3450, ref: "SLK7D1F5W2" },
  { label: "Clinic invoice #318", amount: 1800, ref: "SLK8E4G6Y9" },
];

const baseBars = [38, 52, 44, 61, 48, 70, 58, 76, 64, 83, 72, 90];
const ease = [0.22, 1, 0.36, 1] as const;
const kes = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;

export function HeroPreview() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = useMotionValue(0);
  const totalText = useTransform(total, kes);

  // Count up once on load.
  useEffect(() => {
    return tween(0, 184250, reduce ? 0 : 2200, (v) => total.set(v), 500);
  }, [total, reduce]);

  // A new payment "arrives" every few seconds; pauses on hover or keyboard focus.
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setTick((t) => t + 1), 3200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  useEffect(() => {
    if (tick === 0) return;
    const p = payments[(tick - 1) % payments.length];
    return tween(total.get(), total.get() + p.amount, 900, (v) => total.set(v));
  }, [tick, total]);

  const latest = payments[tick % payments.length];
  const feed = [0, 1, 2].map((i) => {
    const idx = (((tick - i) % payments.length) + payments.length) % payments.length;
    return { ...payments[idx], key: tick - i };
  });
  const bars = baseBars.map((h, i) => (i === baseBars.length - 1 ? Math.min(100, h + (tick % 3) * 4) : h));

  return (
    <div
      className="relative"
      role="img"
      aria-label="Illustration: a collections dashboard receiving and reconciling M-Pesa payments automatically"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* Glow behind the window */}
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-brand/40 via-accent/20 to-indigo-500/30 blur-3xl" />

      <m.div
        aria-hidden
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.35 }}
        style={{ transformPerspective: 1200 }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-deep/80 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        {/* Window bar */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-xs font-medium text-slate-400">Collections dashboard</span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
            <span className="pulse-ring relative h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
          </span>
        </div>

        <div className="grid gap-4 p-5">
          {/* KPI + chart */}
          <div className="flex items-end justify-between gap-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="shrink-0">
              <p className="text-xs text-slate-400">Collected today</p>
              <m.p className="mt-1 whitespace-nowrap font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">{totalText}</m.p>
              <p className="mt-1.5 flex items-center gap-1 whitespace-nowrap text-xs text-emerald-300">
                <TrendingUp size={13} /> 100% reconciled automatically
              </p>
            </div>
            <div className="flex h-16 w-full max-w-[11rem] items-end gap-1">
              {bars.map((h, i) => (
                <m.span
                  key={i}
                  className={`flex-1 origin-bottom rounded-t-sm ${i === bars.length - 1 ? "bg-gradient-to-t from-accent to-emerald-300" : "bg-gradient-to-t from-brand/60 to-sky-400/80"}`}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: h / 100 }}
                  transition={{ duration: 0.9, ease, delay: tick === 0 ? 0.6 + i * 0.05 : 0 }}
                  style={{ height: "100%" }}
                />
              ))}
            </div>
          </div>

          {/* Payment feed */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-slate-400">Latest M-Pesa payments</p>
            <ul className="mt-3 space-y-2.5">
              <AnimatePresence initial={false} mode="popLayout">
                {feed.map((p, i) => (
                  <m.li
                    key={p.key}
                    initial={{ opacity: 0, y: -14, scale: 0.96 }}
                    animate={{ opacity: i === 2 ? 0.45 : 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, ease }}
                    className="flex items-center gap-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mpesa/15 text-mpesa">
                      <Smartphone size={14} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium text-slate-200">{p.label}</span>
                      <span className="block font-mono text-[10px] text-slate-500">{p.ref}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-white tabular-nums">{p.amount.toLocaleString("en-KE")}</span>
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </m.div>

      {/* Floating notification */}
      <div aria-hidden className="absolute -bottom-6 left-4 right-4 sm:-left-8 sm:right-auto">
        <AnimatePresence mode="wait">
          <m.div
            key={tick}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.45, ease, delay: tick === 0 ? 1.4 : 0 }}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/95 px-4 py-3 shadow-xl shadow-black/30 backdrop-blur"
          >
            <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
            <div>
              <p className="text-sm font-semibold text-ink">Payment confirmed · {kes(latest.amount)}</p>
              <p className="text-xs text-muted">Matched to record and receipt sent by SMS</p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      <p aria-hidden className="absolute -top-7 right-0 text-[11px] uppercase tracking-[0.14em] text-slate-500">Illustrative demo</p>
    </div>
  );
}
