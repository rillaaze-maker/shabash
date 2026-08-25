"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Logo } from "@/components/site/Logo";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/format";

export function AdminShell({
  children,
  breadcrumb,
  onSignOut,
}: {
  children: ReactNode;
  breadcrumb?: { href: string; label: string };
  onSignOut: () => void;
}) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur-lg">
        <Container size="lg" className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo href="/admin" />
            <span className="hidden rounded-full bg-cream-deep px-3 py-1 text-xs font-bold text-ink-soft sm:inline">
              پنل تالار
            </span>
          </div>

          <div className="flex items-center gap-2">
            {breadcrumb ? (
              <Link
                href={breadcrumb.href}
                className="hidden text-sm font-bold text-ink-soft transition-colors hover:text-ink sm:inline"
              >
                {breadcrumb.label}
              </Link>
            ) : null}
            <button
              onClick={onSignOut}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
            >
              <LogOut className="h-4 w-4" />
              خروج
            </button>
          </div>
        </Container>
      </header>

      <main className="pb-24 pt-10 sm:pt-12">{children}</main>
    </div>
  );
}

export function StatCard({
  value,
  label,
  tint = "bg-paper",
}: {
  value: string;
  label: string;
  tint?: string;
}) {
  return (
    <div className={cx("rounded-2xl border border-line p-5", tint)}>
      <p className="text-3xl font-black">{value}</p>
      <p className="mt-1.5 text-sm text-ink-soft">{label}</p>
    </div>
  );
}
