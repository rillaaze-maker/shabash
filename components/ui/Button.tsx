import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cx } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap " +
  "transition-[transform,background-color,box-shadow,border-color] duration-200 ease-out " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-blush text-white shadow-[0_10px_24px_-10px_rgba(255,46,126,0.85)] hover:bg-blush-deep hover:shadow-[0_16px_32px_-12px_rgba(255,46,126,0.9)] hover:-translate-y-0.5",
  secondary:
    "bg-paper text-ink border border-line hover:border-ink/25 hover:-translate-y-0.5 hover:shadow-soft",
  ghost: "text-ink hover:bg-ink/5",
  // For the dark panels. A variant rather than a text-cream override on ghost:
  // both are plain utilities, so stylesheet order decides the winner and the
  // label silently turns near-black on a near-black background.
  onDark:
    "border border-cream/30 text-cream hover:bg-cream/10 hover:border-cream/50 hover:-translate-y-0.5",
  danger: "bg-white text-blush-deep border border-blush/30 hover:bg-blush-mist",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base sm:h-15 sm:px-10 sm:text-lg",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button
      className={cx(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
