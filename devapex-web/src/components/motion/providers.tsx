"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";

const loadFeatures = () => import("./features").then((mod) => mod.default);

// Smooth scrolling (Lenis) and lazy-loaded animation features (Motion) for the
// whole site. Both honour the visitor's "reduce motion" setting.
export function MotionProviders({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadFeatures} strict>
          {children}
        </LazyMotion>
      </MotionConfig>
    </ReactLenis>
  );
}
