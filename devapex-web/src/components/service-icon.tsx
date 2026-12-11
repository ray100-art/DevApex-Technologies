import { BrainCircuit, Code2, GraduationCap, Palette, Server, ShieldCheck, Workflow, Wrench } from "lucide-react";
import type { Service } from "@/lib/content";

const icons = {
  code: Code2,
  wrench: Wrench,
  workflow: Workflow,
  brain: BrainCircuit,
  shield: ShieldCheck,
  server: Server,
  palette: Palette,
  graduation: GraduationCap,
};

export function ServiceIcon({ icon, size = 22, className = "" }: { icon: Service["icon"]; size?: number; className?: string }) {
  const Icon = icons[icon];
  return (
    <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand ${className}`}>
      <Icon size={size} aria-hidden />
    </span>
  );
}
