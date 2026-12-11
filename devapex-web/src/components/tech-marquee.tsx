const tech = [
  "Next.js", "React", "TypeScript", "Spring Boot", "FastAPI", "Python", "PostgreSQL", "M-Pesa Daraja",
  "Docker", "Android", "Kotlin", "React Native", "LangGraph", "n8n", "WhatsApp Business API", "Power BI", "Groq LLMs", "Figma", "Microsoft 365", "MikroTik", "GitHub Actions",
];

/** Endless strip of the technologies DevApex builds with (pauses on hover). */
export function TechMarquee() {
  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {tech.map((t) => (
        <li key={t} className="flex items-center gap-3 px-6 font-mono text-sm text-slate-400 whitespace-nowrap">
          <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden">
      <div className="marquee-track">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
