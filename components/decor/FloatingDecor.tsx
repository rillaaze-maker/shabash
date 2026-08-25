"use client";

import { motion } from "motion/react";
import type { ComponentType, SVGProps } from "react";

import { Balloon, Burst, Heart, Note, Rings, Spark } from "./Shapes";

type ShapeName = "burst" | "spark" | "balloon" | "note" | "heart" | "rings";

const SHAPES: Record<ShapeName, ComponentType<SVGProps<SVGSVGElement>>> = {
  burst: Burst,
  spark: Spark,
  balloon: Balloon,
  note: Note,
  heart: Heart,
  rings: Rings,
};

export interface DecorItem {
  shape: ShapeName;
  /** percentage positions within the parent */
  top: string;
  /** measured from the inline-start edge (right, in RTL) */
  start: string;
  size: number;
  className: string;
  rotate?: number;
  delay?: number;
  /** hide the busiest pieces on small screens */
  hideOnMobile?: boolean;
}

/**
 * Confetti scattered behind a section. Purely decorative: aria-hidden,
 * pointer-events off, and it settles into a slow float rather than looping
 * anything attention-grabbing.
 */
export function FloatingDecor({ items }: { items: DecorItem[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item, i) => {
        const Shape = SHAPES[item.shape];
        return (
          <motion.div
            key={i}
            className={`absolute ${item.className} ${item.hideOnMobile ? "hidden md:block" : ""}`}
            style={{
              top: item.top,
              insetInlineStart: item.start,
              width: item.size,
              height: item.size,
            }}
            initial={{ opacity: 0, scale: 0.4, rotate: (item.rotate ?? 0) - 25 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: item.rotate ?? 0,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.7, delay: 0.25 + (item.delay ?? i * 0.07) },
              scale: {
                type: "spring",
                stiffness: 180,
                damping: 14,
                delay: 0.25 + (item.delay ?? i * 0.07),
              },
              rotate: { duration: 0.8, delay: 0.25 + (item.delay ?? i * 0.07) },
              y: {
                duration: 5 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              },
            }}
          >
            <Shape className="h-full w-full" />
          </motion.div>
        );
      })}
    </div>
  );
}
