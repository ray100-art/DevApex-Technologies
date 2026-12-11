import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} {...props} />;
}

const buttonStyles = {
  primary: "btn-shine bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark",
  secondary: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  light: "btn-shine bg-white text-ink shadow-lg shadow-black/20 hover:bg-brand-soft",
  ghostLight: "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-white/50 hover:bg-white/10",
};

type ButtonProps = {
  href: string;
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export function Button({ href, variant = "primary", children, className = "", external }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${buttonStyles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-accent" : "text-brand"}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light,
  center,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-slate-300" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div aria-hidden className="aurora opacity-25">
        <span />
        <span />
      </div>
      <Container className="relative py-16 sm:py-20">
        <div className="rise">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="rise-soft mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl" style={{ "--d": "0.08s" } as CSSProperties}>
          {title}
        </h1>
        <p className="rise-soft mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ "--d": "0.16s" } as CSSProperties}>
          {intro}
        </p>
        {children && (
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "0.24s" } as CSSProperties}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
