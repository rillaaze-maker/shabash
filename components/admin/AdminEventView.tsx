"use client";

import Link from "next/link";
import { ArrowRight, CalendarHeart, ExternalLink, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { useAdminToken } from "@/components/admin/AdminGuard";
import { StatCard } from "@/components/admin/AdminShell";
import { PhotoManager } from "@/components/admin/PhotoManager";
import { EventLinks, QrPanel } from "@/components/admin/QrPanel";
import { Container } from "@/components/ui/Container";
import { LoadError, PageLoading } from "@/components/ui/States";
import { getEventWithPhotos, statsFor } from "@/lib/data";
import { fa, faDate } from "@/lib/format";
import type { EventStats, Upload, WeddingEvent } from "@/lib/types";

export function AdminEventView({ slug }: { slug: string }) {
  const token = useAdminToken();
  const [event, setEvent] = useState<WeddingEvent | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [stats, setStats] = useState<EventStats | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const { event: found, photos } = await getEventWithPhotos(slug, token);
        if (!active) return;

        setEvent(found);
        setUploads(photos);
        setStats(statsFor(photos, found));
        setState("ready");
      } catch {
        if (active) setState("error");
      }
    })();

    return () => {
      active = false;
    };
  }, [slug, token, attempt]);

  const retry = useCallback(() => {
    setState("loading");
    setAttempt((n) => n + 1);
  }, []);

  if (state === "loading") return <PageLoading />;
  if (state === "error" || !event || !stats) {
    return (
      <LoadError
        message="نتوانستیم این مراسم را بارگذاری کنیم."
        onRetry={retry}
      />
    );
  }

  return (
    <Container size="lg">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
      >
        <ArrowRight className="h-4 w-4" />
        بازگشت به مراسم‌ها
      </Link>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="text-3xl font-black sm:text-4xl">{event.title}</h1>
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
        </div>

        <div className="flex flex-wrap gap-2">
          <EventLinks slug={event.slug} />
          <Link
            href={`/demo/${event.slug}/gallery`}
            target="_blank"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-paper px-4 text-sm font-bold transition-colors hover:border-ink/25"
          >
            <ExternalLink className="h-4 w-4" />
            دیدن آلبوم
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <StatCard value={fa(stats.photos)} label="عکس منتشرشده" />
        <StatCard value={fa(stats.guests)} label="مهمان مشارکت‌کننده" />
        <StatCard value={fa(stats.tables)} label="میز" />
        <StatCard value={fa(stats.hidden)} label="عکس پنهان‌شده" />
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-black">کدهای QR</h2>
        <p className="mt-2 text-sm text-ink-soft">
          کد هر میز را دانلود کنید یا مستقیم کارت‌های آمادهٔ چاپ را بگیرید.
        </p>
        <div className="mt-5">
          <QrPanel slug={event.slug} tableCount={event.tableCount} />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-black">عکس‌های مهمان‌ها</h2>
        <p className="mt-2 text-sm text-ink-soft">
          هر عکس را می‌توانید از آلبوم عمومی پنهان کنید یا برای همیشه حذف کنید.
        </p>
        <div className="mt-6">
          <PhotoManager
            initial={uploads}
            token={token}
            onChanged={(next) => setStats(statsFor(next, event))}
          />
        </div>
      </section>
    </Container>
  );
}
