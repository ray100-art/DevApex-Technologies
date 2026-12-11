import type { Metadata } from "next";
import { ArrowRight, Handshake } from "lucide-react";
import { services } from "@/lib/content";
import { Container, PageHero } from "@/components/ui";
import { ServiceIcon } from "@/components/service-icon";
import { CtaBand } from "@/components/cta-band";
import { SpotlightLink } from "@/components/motion/spotlight";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description: "Software development and maintenance, workflow automation, data and AI, cybersecurity, cloud and IT, creative and digital marketing, and training for Kenyan organisations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Every technology service your organisation needs, under one roof"
        intro="Eight practice areas, one accountable team. Each service starts with a short, paid first step so you can judge our work before committing to a larger project."
      />
      <section className="py-20">
        <Container>
          <Stagger className="space-y-4" gap={0.06}>
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <SpotlightLink
                  href={`/services/${s.slug}`}
                  className="group grid gap-6 rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:border-transparent hover:shadow-xl hover:shadow-brand/10 md:grid-cols-[auto_1fr_auto] md:items-center"
                >
                  <ServiceIcon icon={s.icon} />
                  <div>
                    <h2 className="text-xl font-semibold text-ink">{s.name}</h2>
                    <p className="mt-2 max-w-2xl leading-relaxed text-muted">{s.short}</p>
                    <p className="mt-3 text-sm text-ink-soft">
                      {s.packages.map((p) => p.name).join(" · ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 md:flex-col md:items-end">
                    <span className="text-sm font-medium text-ink">{s.packages[0].price}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
                      Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </SpotlightLink>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 flex flex-col gap-4 rounded-2xl bg-ink p-8 text-white sm:flex-row sm:items-center">
            <Handshake size={28} className="shrink-0 text-accent" aria-hidden />
            <div>
              <h2 className="font-semibold">One contract, one point of contact</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                Where a job needs specialist certification, such as penetration testing, we bring in vetted partners and stay
                accountable to you for the whole result.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
      <CtaBand title="Not sure which service you need?" body="Describe the problem in your own words and we will recommend the smallest sensible first step." />
    </>
  );
}
