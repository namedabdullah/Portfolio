"use client";

import { MotionConfig } from "framer-motion";

/**
 * App-wide motion settings. `reducedMotion="user"` makes every Framer Motion
 * animation honor the OS "reduce motion" preference automatically — disabling
 * transform/layout motion while keeping opacity, with no per-component gating.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
