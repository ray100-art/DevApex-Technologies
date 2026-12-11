"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import { KindBadge, ProjectVisual } from "@/components/project-card";

export type ShowcaseProject = Pick<CaseStudy, "slug" | "name" | "sector" | "kind" | "summary" | "stack" | "image" | "panel">;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Pinned scroll showcase. On large screens the visual stays pinned on the left and
 * changes to whichever project is in the middle of the screen; on small screens each
 * project shows its own visual inline. Works without JavaScript (the first visual stays).
 */
export function WorkShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      // A thin band across the middle of the screen decides which project is current.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const n = projects.length;

  return (
    <div className="mt-14 lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      {/* Pinned stage (decorative copy of the visuals; the list carries the content) */}
      <div aria-hidden className="hidden lg:block">
        <div data-stage className="sticky top-[max(7rem,calc(50vh-13rem))]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-brand/10">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-out ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              >
                <ProjectVisual project={p} sizes="(min-width: 1280px) 620px, 55vw" />
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <span className="font-mono text-sm tabular-nums text-ink">
              {pad(active + 1)} <span className="text-slate-400">/ {pad(n)}</span>
            </span>
            <span className="relative h-px flex-1 bg-line">
              <span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand to-accent transition-[width] duration-500 ease-out"
                style={{ width: `${((active + 1) / n) * 100}%` }}
              />
            </span>
            <span className="text-sm font-medium text-ink-soft">{projects[active].name}</span>
          </div>
        </div>
      </div>

      <ol>
        {projects.map((p, i) => (
          <li
            key={p.slug}
            ref={(el) => {
              items.current[i] = el;
            }}
            data-index={i}
            className={`border-t border-line py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:border-l-2 lg:border-t-0 lg:py-12 lg:pl-8 lg:transition-colors lg:duration-500 lg:first:pt-12 ${
              i === active ? "lg:border-l-brand" : "lg:border-l-line"
            }`}
          >
            <div className="mb-6 overflow-hidden rounded-xl border border-line lg:hidden">
              <ProjectVisual project={p} sizes="(min-width: 640px) 600px, 100vw" />
            </div>
            <p className="font-mono text-xs text-brand">{pad(i + 1)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">{p.sector}</span>
              <KindBadge kind={p.kind} />
            </div>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{p.name}</h3>
            <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology">
              {p.stack.slice(0, 5).map((t) => (
                <li key={t} className="rounded-full bg-surface px-2.5 py-1 text-xs text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href={`/work/${p.slug}`}
              className="group mt-6 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand"
            >
              Read the {p.name} case study
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
