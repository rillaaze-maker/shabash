"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Motion animates via JS, so the reduced-motion CSS in globals.css doesn't
 * reach it. `reducedMotion="user"` makes every transform/opacity animation in
 * the app honour the OS setting.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
