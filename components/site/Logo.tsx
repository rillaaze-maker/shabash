import Link from "next/link";

import { Burst } from "@/components/decor/Shapes";
import { cx } from "@/lib/format";

export function Logo({
  className,
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center gap-2 text-xl font-black text-ink",
        className,
      )}
      aria-label="شاباش — صفحهٔ اصلی"
    >
      <Burst className="h-5 w-5 text-blush transition-transform duration-500 ease-out group-hover:rotate-90" />
      <span>شاباش</span>
    </Link>
  );
}
