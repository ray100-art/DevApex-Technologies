import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import { SpotlightLink } from "./motion/spotlight";

const kindStyles: Record<CaseStudy["kind"], string> = {
  Live: "bg-emerald-50 text-emerald-700",
  "Working prototype": "bg-sky-50 text-sky-700",
  "In development": "bg-amber-50 text-amber-700",
};

export function KindBadge({ kind }: { kind: CaseStudy["kind"] }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${kindStyles[kind]}`}>
      {kind === "Live" && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />}
      {kind}
    </span>
  );
}

/** Screenshot, or a feature panel for projects without one yet (16:10 on cards, a compact band on the project page). */
export function ProjectVisual({
  project,
  priority,
  sizes,
  variant = "card",
}: {
  project: Pick<CaseStudy, "image" | "panel">;
  priority?: boolean;
  sizes: string;
  variant?: "card" | "page";
}) {
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={1200}
        height={750}
        sizes={sizes}
        priority={priority}
        className="aspect-[16/10] w-full object-cover object-top"
      />
    );
  }
  if (project.panel) {
    const large = variant === "page";
    return (
      <div
        className={`relative flex w-full flex-col justify-center overflow-hidden bg-ink-deep ${
          large ? "p-6 sm:p-10" : "@container aspect-[16/10] p-4"
        }`}
      >
        <div aria-hidden className="aurora opacity-40">
          <span />
          <span />
        </div>
        <p className={`relative font-mono uppercase tracking-wider text-sky-300 ${large ? "text-xs" : "text-[11px]"}`}>
          {project.panel.eyebrow}
        </p>
        <dl className={`relative grid grid-cols-2 ${large ? "mt-5 gap-4 lg:grid-cols-4" : "mt-2.5 gap-2"}`}>
          {project.panel.rows.map((r) => (
            <div key={r.label} className={`rounded-lg bg-white/5 ring-1 ring-white/10 ${large ? "p-5" : "p-2.5"}`}>
              <dt className={`font-semibold text-white ${large ? "text-base" : "text-xs"}`}>{r.label}</dt>
              <dd className={`mt-1 leading-snug text-slate-300 ${large ? "text-sm" : "hidden text-[11px] @xs:block"}`}>
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  return null;
}

export function ProjectCard({ project }: { project: CaseStudy }) {
  const hasVisual = Boolean(project.image || project.panel);
  return (
    <SpotlightLink
      tilt
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-brand/10"
    >
      {hasVisual && (
        <div className="overflow-hidden border-b border-line">
          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <ProjectVisual project={project} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">{project.sector}</span>
          <KindBadge kind={project.kind} />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-ink">{project.name}</h3>
        <p className="mt-3 line-clamp-4 flex-1 leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t} className="rounded-full bg-surface px-2.5 py-1 text-xs text-ink-soft">{t}</span>
          ))}
        </div>
        <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">
          Read case study <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </SpotlightLink>
  );
}
