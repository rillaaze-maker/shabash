"use client";

import { motion } from "motion/react";

import { cx } from "@/lib/format";
import { resolveImageUrl } from "@/lib/paths";

export interface PolaroidProps {
  src: string;
  alt: string;
  /** handwritten-feeling line under the photo, usually the guest's name */
  caption?: string;
  /** small muted line beside the caption, usually the table */
  meta?: string;
  aspectRatio?: number;
  /** resting tilt in degrees; hover straightens the frame */
  tilt?: number;
  onClick?: () => void;
  className?: string;
  eager?: boolean;
}

/**
 * A photo in a polaroid frame: white border, deep bottom lip for the caption,
 * a resting tilt that straightens when you reach for it.
 */
export function Polaroid({
  src,
  alt,
  caption,
  meta,
  aspectRatio = 0.75,
  tilt = 0,
  onClick,
  className,
  eager = false,
}: PolaroidProps) {
  const interactive = Boolean(onClick);

  return (
    <motion.figure
      initial={{ rotate: tilt }}
      whileHover={interactive ? { rotate: 0, y: -8, scale: 1.02 } : { rotate: 0 }}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ rotate: tilt }}
      className={cx(
        "group rounded-[12px] bg-paper p-2.5 pb-3 shadow-polaroid",
        interactive && "cursor-zoom-in hover:shadow-lift",
        className,
      )}
      onClick={onClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
    >
      <div
        className="overflow-hidden rounded-[5px] bg-cream-deep"
        style={{ aspectRatio }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolveImageUrl(src)}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <figcaption className="flex min-h-11 items-center justify-between gap-2 px-1.5 pt-2.5">
        <span className="truncate text-[0.9rem] font-bold text-ink">
          {caption ?? "Â "}
        </span>
        {meta ? (
          <span className="shrink-0 text-xs font-medium text-ink-soft">{meta}</span>
        ) : null}
      </figcaption>
    </motion.figure>
  );
}
