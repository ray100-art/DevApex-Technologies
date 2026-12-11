import { ArrowRight } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { Button, Container } from "./ui";
import { Spotlight } from "./motion/spotlight";
import { Reveal } from "./motion/reveal";

export function CtaBand({
  title = "Have a process that should be a system?",
  body = "Tell us what slows your team down. We will reply within one working day with honest next steps, even if that means we are not the right fit.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div aria-hidden className="aurora opacity-70">
        <span />
        <span />
        <span />
      </div>
      <div aria-hidden className="grid-fade" />
      <Spotlight />
      <Container className="relative py-20 sm:py-24">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-slate-300">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/quote" variant="light">
              Request a quote <ArrowRight size={16} aria-hidden />
            </Button>
            <Button href={whatsappLink()} variant="ghostLight" external>WhatsApp {site.shortName}</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
