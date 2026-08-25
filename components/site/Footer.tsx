import Link from "next/link";

import { Logo } from "@/components/site/Logo";
import { Container } from "@/components/ui/Container";
import { DEMO_SLUG } from "@/lib/demo-data";

const LINKS = [
  { href: `/demo/${DEMO_SLUG}`, label: "صفحهٔ مهمان" },
  { href: `/demo/${DEMO_SLUG}/gallery`, label: "آلبوم نمونه" },
  { href: "/print/demo", label: "کارت‌های میز" },
  { href: "/admin", label: "پنل تالار" },
];

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line py-12">
      <Container size="lg">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-center sm:text-right">
            <Logo />
            <p className="mt-2 text-sm text-ink-soft">
              آلبوم زندهٔ عروسی برای تالارهای ایران
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-10 text-center text-xs text-ink-soft/70">
          نسخهٔ نمایشی محصول · ساخته‌شده برای ارائه به تالارهای عروسی
        </p>
      </Container>
    </footer>
  );
}
