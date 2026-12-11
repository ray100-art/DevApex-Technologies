"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "motion/react";

type Step = { step: string; name: string; time: string; body: string };

/** Process steps joined by a line that draws itself as you scroll; each step lights up as the line reaches it. */
export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  // Lenis already smooths scrolling, so the raw progress is smooth enough.
  const progress = scrollYProgress;

  return (
    <div ref={ref} className="relative mt-14">
      {/* Track + drawn line: horizontal on large screens, vertical on small */}
      <div aria-hidden className="absolute left-[19px] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[19px] lg:h-px lg:w-full">
        <m.div
          className="h-full w-full origin-top bg-gradient-to-b from-accent via-sky-400 to-brand lg:hidden"
          style={{ scaleY: progress }}
        />
        <m.div
          className="hidden h-full w-full origin-left bg-gradient-to-r from-accent via-sky-400 to-brand lg:block"
          style={{ scaleX: progress }}
        />
      </div>

      <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
        {steps.map((s, i) => (
          <StepItem key={s.step} step={s} progress={progress} at={i / steps.length} />
        ))}
      </ol>
    </div>
  );
}

function StepItem({ step, progress, at }: { step: Step; progress: MotionValue<number>; at: number }) {
  const lit = useTransform(progress, [at, at + 0.08], [0, 1]);
  const ring = useTransform(lit, (v) => `0 0 0 ${v * 6}px rgb(20 184 166 / ${v * 0.18})`);
  const borderColor = useTransform(lit, [0, 1], ["rgba(255,255,255,0.15)", "rgba(20,184,166,1)"]);

  return (
    <li className="relative pl-14 lg:pl-0 lg:pt-14">
      <m.span
        style={{ boxShadow: ring, borderColor }}
        className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border bg-ink font-mono text-sm text-accent"
      >
        {step.step}
      </m.span>
      <h3 className="text-lg font-semibold text-white">{step.name}</h3>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">{step.time}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.body}</p>
    </li>
  );
}
