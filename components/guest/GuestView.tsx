"use client";

import { CalendarHeart, Images, MapPin } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { FloatingDecor, type DecorItem } from "@/components/decor/FloatingDecor";
import { Logo } from "@/components/site/Logo";
import { Container } from "@/components/ui/Container";
import { LoadError, PageLoading } from "@/components/ui/States";
import { UploadPanel } from "@/components/upload/UploadPanel";
import { ApiError } from "@/lib/api";
import { getEventWithPhotos } from "@/lib/data";
import { fa, faDate } from "@/lib/format";
import type { WeddingEvent } from "@/lib/types";

const DECOR: DecorItem[] = [
  { shape: "burst", top: "18%", start: "6%", size: 26, className: "text-sky", rotate: -12 },
  { shape: "burst", top: "12%", start: "88%", size: 22, className: "text-blush", rotate: 15 },
  { shape: "spark", top: "58%", start: "92%", size: 18, className: "text-butter", hideOnMobile: true },
  { shape: "heart", top: "62%", start: "4%", size: 16, className: "text-lilac", rotate: -8, hideOnMobile: true },
  { shape: "balloon", top: "8%", start: "20%", size: 24, className: "text-tangerine", rotate: -10, hideOnMobile: true },
  { shape: "spark", top: "26%", start: "76%", size: 14, className: "text-lilac", hideOnMobile: true },
];

export function GuestView({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const rawTable = searchParams.get("t") ?? "";
  const table = /^\d{1,3}$/.test(rawTable) ? rawTable : "";

  const [event, setEvent] = useState<WeddingEvent | null>(null);
  const [photoCount, setPhotoCount] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const { event: found, photos } = await getEventWithPhotos(slug);
        if (!active) return;

        setEvent(found);
        setPhotoCount(photos.length);
        setState("ready");
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof ApiError && err.status === 404
            ? "این مراسم پیدا نشد. لطفاً کد روی میزتان را دوباره اسکن کنید."
            : "نتوانستیم به آلبوم وصل شویم. اینترنت‌تان را بررسی کنید و دوباره تلاش کنید.",
        );
        setState("error");
      }
    })();

    return () => {
      active = false;
    };
  }, [slug, attempt]);

  const retry = useCallback(() => {
    setState("loading");
    setAttempt((n) => n + 1);
  }, []);

  const galleryHref = `/demo/${slug}/gallery`;

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line/70">
        <Container size="sm" className="flex h-16 items-center justify-between">
          <Logo />
          <Link
            href={galleryHref}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
          >
            <Images className="h-4 w-4" />
            آلبوم جشن
          </Link>
        </Container>
      </header>

      {state === "loading" ? <PageLoading /> : null}
      {state === "error" ? <LoadError message={error} onRetry={retry} /> : null}

      {state === "ready" && event ? (
        <main className="pb-20">
          <section className="grain relative overflow-hidden pt-12 pb-10 sm:pt-16">
            <FloatingDecor items={DECOR} />

            <Container size="sm" className="relative text-center">
              {table ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-bold text-cream">
                  میز شمارهٔ {fa(table)}
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-bold text-ink-soft">
                  خوش آمدید
                </span>
              )}

              <h1 className="display mt-6 text-[clamp(2.4rem,11vw,4.5rem)]">
                {event.coupleNames}
              </h1>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarHeart className="h-4 w-4" />
                  {faDate(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {event.venueName}
                </span>
              </div>

              <p className="mx-auto mt-8 max-w-md text-lg leading-9 text-ink sm:text-xl sm:leading-10">
                عکس‌هایی که امشب گرفته‌اید را اینجا بگذارید تا در آلبوم مشترک جشن
                برای همیشه بماند.
              </p>
            </Container>
          </section>

          <Container size="sm">
            <UploadPanel
              event={event}
              galleryHref={galleryHref}
              initialTable={table}
              onUploaded={(count) => setPhotoCount((current) => current + count)}
            />

            <div className="mt-8 text-center">
              <Link
                href={galleryHref}
                className="group inline-flex items-center gap-2 text-[0.95rem] font-bold text-ink transition-colors hover:text-blush"
              >
                <Images className="h-4.5 w-4.5" />
                دیدن آلبوم جشن
                {photoCount > 0 ? (
                  <span className="rounded-full bg-cream-deep px-2.5 py-0.5 text-xs font-bold text-ink-soft transition-colors group-hover:bg-blush-mist">
                    {fa(photoCount)} عکس
                  </span>
                ) : null}
              </Link>
            </div>
          </Container>
        </main>
      ) : null}
    </div>
  );
}
