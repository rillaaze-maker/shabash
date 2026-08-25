"use client";

import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/site/Logo";
import { DEMO_SLUG } from "@/lib/demo-data";
import { cx } from "@/lib/format";

const LINKS = [
  { href: "#how", label: "چطور کار می‌کند" },
  { href: "#venues", label: "برای تالارها" },
  { href: "#couples", label: "برای عروس و داماد" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cx(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-cream/85 backdrop-blur-lg"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ButtonLink href="/admin" variant="ghost" size="sm" className="hidden sm:inline-flex">
            پنل تالار
          </ButtonLink>
          <ButtonLink href={`/demo/${DEMO_SLUG}`} size="sm">
            مشاهدهٔ دمو
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
