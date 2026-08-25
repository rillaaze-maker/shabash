"use client";

import Link from "next/link";
import { ArrowLeft, CalendarHeart, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { useAdminToken } from "@/components/admin/AdminGuard";
import { StatCard } from "@/components/admin/AdminShell";
import { Container } from "@/components/ui/Container";
import { LoadError, PageLoading } from "@/components/ui/States";
import { listAdminEvents, type AdminEventSummary } from "@/lib/data";
import { fa, faDate } from "@/lib/format";

export function AdminDashboard() {
  const token = useAdminToken();
  const [rows, setRows] = useState<AdminEventSummary[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const loaded = await listAdminEvents(token);
        if (!active) return;

        setRows(loaded);
        setState("ready");
      } catch {
        if (active) setState("error");
      }
    })();

    return () => {
      active = false;
    };
  }, [token, attempt]);

  const retry = useCallback(() => {
    setState("loading");
    setAttempt((n) => n + 1);
  }, []);

  if (state === "loading") return <PageLoading />;
  if (state === "error") {
    return (
      <LoadError
        message="نتوانستیم مراسم‌ها را بارگذاری کنیم. اتصال اینترنت را بررسی کنید."
        onRetry={retry}
      />
    );
  }

  const totals = rows.reduce(
    (acc, row) => ({
      photos: acc.photos + row.stats.photos,
      guests: acc.guests + row.stats.guests,
      hidden: acc.hidden + row.stats.hidden,
    }),
    { photos: 0, guests: 0, hidden: 0 },
  );

  return (
    <Container size="lg">
      <h1 className="text-3xl font-black sm:text-4xl">مراسم‌های شما</h1>
      <p className="mt-2.5 text-ink-soft">
        آلبوم هر مراسم را ببینید، عکس‌ها را بررسی کنید و کارت‌های QR میزها را
        بگیرید.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <StatCard value={fa(rows.length)} label="مراسم فعال" />
        <StatCard value={fa(totals.photos)} label="عکس منتشرشده" />
        <StatCard value={fa(totals.guests)} label="مهمان مشارکت‌کننده" />
        <StatCard value={fa(totals.hidden)} label="عکس پنهان‌شده" />
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {rows.map(({ event, stats }) => (
          <Link
            key={event.id}
            href={`/admin/events/${event.slug}`}
            className="group grid gap-6 rounded-card border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:grid-cols-[1fr_auto] sm:items-center sm:p-7"
          >
            <div>
              <h2 className="text-xl font-black sm:text-2xl">{event.title}</h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarHeart className="h-4 w-4" />
                  {faDate(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {event.venueName}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Pill>{fa(stats.photos)} عکس</Pill>
                <Pill>{fa(stats.guests)} مهمان</Pill>
                <Pill>{fa(stats.tables)} میز</Pill>
                {stats.hidden > 0 ? (
                  <Pill tone="muted">{fa(stats.hidden)} پنهان</Pill>
                ) : null}
              </div>
            </div>

            <span className="inline-flex h-12 items-center gap-2 self-start rounded-full bg-ink px-6 font-bold text-white transition-transform duration-300 group-hover:-translate-x-1 sm:self-auto">
              مدیریت مراسم
              <ArrowLeft className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </Container>
  );
}

function Pill({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "muted";
}) {
  return (
    <span
      className={
        tone === "muted"
          ? "rounded-full bg-cream-deep px-3 py-1 text-xs font-bold text-ink-soft"
          : "rounded-full bg-blush-mist px-3 py-1 text-xs font-bold text-blush-deep"
      }
    >
      {children}
    </span>
  );
}
