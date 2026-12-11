import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies, industries, principles, process, services } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Button, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { ServiceIcon } from "@/components/service-icon";
import { CtaBand } from "@/components/cta-band";
import { TechMarquee } from "@/components/tech-marquee";
import { HeroPreview } from "@/components/motion/hero-preview";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { CountUp } from "@/components/motion/count-up";
import { ProcessTimeline } from "@/components/motion/process-timeline";
import { Spotlight, SpotlightLink } from "@/components/motion/spotlight";
import { WorkShowcase } from "@/components/motion/work-showcase";
import { HeroField } from "@/components/motion/hero-field";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const headlineLead = "Replace spreadsheets and guesswork with".split(" ");
const headlineAccent = "systems your team trusts.";

const guarantees = [
  "A written scope and fixed price before work starts",
  "Working software to review every two weeks",
  "M-Pesa, eTIMS and data protection designed in",
  "Full ownership of your code and data",
  "Staff training and a clear support plan",
];

export default function Home() {
  const featured = caseStudies
    .filter((c) => c.featured)
    .map(({ slug, name, sector, kind, summary, stack, image, panel }) => ({ slug, name, sector, kind, summary, stack, image, panel }));

  const stats = [
    { value: services.length, suffix: "", label: "Practices under one team that is accountable for all of it" },
    { value: 2, suffix: " wks", label: "Between demos of working software you can test" },
    { value: 1, suffix: " day", label: "To reply to every enquiry, with honest next steps" },
    { value: 100, suffix: "%", label: "Of the code, data and documentation owned by you" },
  ];

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-ink">
        <div aria-hidden className="aurora">
          <span />
          <span />
          <span />
        </div>
        <div aria-hidden className="grid-fade" />
        <HeroField />
        <Spotlight />

        <Container className="relative grid gap-16 pb-20 pt-20 sm:pt-28 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-2 pr-3.5 text-xs font-medium text-slate-200 backdrop-blur">
              <span className="pulse-ring relative h-2 w-2 rounded-full bg-accent" aria-hidden />
              Built in Nairobi · M-Pesa ready
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-balance text-white sm:text-5xl xl:text-[3.6rem]">
              {headlineLead.map((w, i) => (
                <span key={i} className="rise-soft inline-block" style={delay(i * 0.05)}>
                  {w}&nbsp;
                </span>
              ))}
              <span className="rise-soft inline-block font-serif text-[1.12em] font-normal italic leading-[1] tracking-normal" style={delay(headlineLead.length * 0.05)}>
                <span className="text-gradient">{headlineAccent}</span>
              </span>
            </h1>

            <p className="rise-soft mt-6 max-w-xl text-lg leading-relaxed text-slate-300" style={delay(0.3)}>
              DevApex Technologies builds and looks after software, automation, data and AI, security, cloud and IT for Kenyan
              organisations, with M-Pesa built in, fixed prices agreed upfront, and a team you can actually reach.
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.7)}>
              <Button href="/quote" variant="light">
                Request a quote <ArrowRight size={16} aria-hidden />
              </Button>
              <Button href={whatsappLink()} variant="ghostLight" external>
                Chat on WhatsApp
              </Button>
            </div>

            <p className="rise mt-8 text-xs uppercase tracking-[0.16em] text-slate-400" style={delay(0.85)}>
              Software · Automation · Data &amp; AI · Security · Cloud · Design
            </p>
          </div>

          <div className="lg:pl-6">
            <HeroPreview />
          </div>
        </Container>

        <div className="relative border-t border-white/10 py-6">
          <p className="sr-only">Technologies we build with</p>
          <TechMarquee />
        </div>
      </section>

      {/* ───────────── Statement (words light up on scroll) ───────────── */}
      <section className="py-24 sm:py-32">
        <Container>
          <Eyebrow>Why we exist</Eyebrow>
          <ScrollText
            className="mt-6 max-w-4xl text-3xl font-semibold leading-snug tracking-tight sm:text-4xl lg:text-[2.75rem]"
            text="Most organisations we meet run on spreadsheets, paper receipts and WhatsApp groups. Money arrives through M-Pesa, but nobody sees it in one place. We build the systems that fix that, and we stay until they work."
          />

          <Stagger className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {guarantees.map((g) => (
              <StaggerItem
                key={g}
                className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed text-ink-soft lg:flex-col"
              >
                <CheckCircle2 size={20} className="shrink-0 text-accent" aria-hidden />
                {g}
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ───────────── Numbers ───────────── */}
      <section className="border-y border-line bg-surface">
        <Container>
          <dl className="grid divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="border-b border-line px-2 py-10 last:border-b-0 sm:border-b-0 sm:px-8">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-5xl font-semibold tracking-tight text-ink">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted">{s.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* ───────────── Services ───────────── */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title="Eight practices. One team accountable for all of it."
              intro="From the first line of code to the security, support and marketing around it. Start with the problem you have today; we combine services when a project needs more than one."
            />
            <Button href="/services" variant="secondary" className="shrink-0">
              Compare services <ArrowRight size={16} aria-hidden />
            </Button>
          </Reveal>
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
            {services.map((s, i) => (
              <StaggerItem key={s.slug}>
                <SpotlightLink
                  tilt
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-brand/10"
                >
                  <div className="flex items-start justify-between">
                    <span className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <ServiceIcon icon={s.icon} />
                    </span>
                    <span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 font-semibold leading-snug text-ink">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
                  <p className="mt-5 flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-soft">{s.packages[0].price}</span>
                    <ArrowRight size={16} className="text-brand transition-transform group-hover:translate-x-1" aria-hidden />
                  </p>
                </SpotlightLink>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ───────────── Industries ───────────── */}
      <section className="bg-surface py-24 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Who we work with"
              title="Built around how Kenyan organisations really operate"
              intro="We focus on sectors where money moves through M-Pesa, records still live on paper, and better data changes outcomes."
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {industries.map((ind, i) => (
              <StaggerItem key={ind.name} className="group h-full bg-white p-7 transition-colors duration-300 hover:bg-brand-soft/60">
                <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-semibold text-ink">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{ind.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ───────────── Featured work ───────────── */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Featured work"
              title="Proof, not promises"
              intro="Systems we have built for real Kenyan problems: live products you can try, with source code you can inspect."
            />
            <Button href="/work" variant="secondary" className="shrink-0">
              All work <ArrowRight size={16} aria-hidden />
            </Button>
          </Reveal>
          <WorkShowcase projects={featured} />
        </Container>
      </section>

      {/* ───────────── Process (line draws as you scroll) ───────────── */}
      <section className="relative overflow-hidden bg-ink py-24 sm:py-28">
        <div aria-hidden className="aurora opacity-50">
          <span />
          <span />
        </div>
        <Container className="relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="How we work"
              title="A clear process, from first call to long-term support"
              intro="No vague timelines or surprise invoices. You know what happens next at every stage."
            />
          </Reveal>
          <ProcessTimeline steps={process} />
        </Container>
      </section>

      {/* ───────────── Principles ───────────── */}
      <section className="py-24 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Why DevApex" title="What you can hold us to" center />
          </Reveal>
          <Stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <StaggerItem key={p.title} className="group">
                <div className="h-1 w-10 rounded bg-gradient-to-r from-brand to-accent transition-all duration-500 group-hover:w-20" />
                <h3 className="mt-5 font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
