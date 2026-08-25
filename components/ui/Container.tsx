import type { ReactNode } from "react";

import { cx } from "@/lib/format";

export function Container({
  children,
  className,
  size = "md",
}: {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const width = {
    sm: "max-w-2xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
  }[size];

  return (
    <div className={cx("mx-auto w-full px-5 sm:px-8", width, className)}>
      {children}
    </div>
  );
}

/** Small uppercase-ish label that sits above section headings. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-bold text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
