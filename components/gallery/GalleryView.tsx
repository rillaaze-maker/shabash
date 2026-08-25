"use client";

import { Camera } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { FloatingDecor, type DecorItem } from "@/components/decor/FloatingDecor";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Logo } from "@/components/site/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LoadError, PageLoading } from "@/components/ui/States";
import { ApiError } from "@/lib/api";
import { getEventWithPhotos, statsFor } from "@/lib/data";
import { fa, faDate } from "@/lib/format";
import type { EventStats, Upload, WeddingEvent } from "@/lib/types";

const DECOR: DecorItem[] = [
  { shape: "burst", top: "22%", start: "5%", size: 24, className: "text-blush", rotate: -14 },
  { shape: "burst", top: "16%", start: "90%", size: 20, className: "text-sky", rotate: 12 },
  { shape: "spark", top: "62%", start: "8%", size: 16, className: "text-butter", hideOnMobile: true },
  { shape: "heart", top: "58%", start: "93%", size: 15, className: "text-lilac", hideOnMobile: true },
];

export function GalleryView({ slug }: { slug: string }) {
  const [event, setEvent] = useState<WeddingEvent | null>(null);
  const [photos, setPhotos] = useState<Upload[]>([]);
  const [stats, setStats] = useState<EventStats | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const { event: found, photos: uploads } = await getEventWithPhotos(slug);
        if (!active) return;

        setEvent(found);
        setPhotos(uploads);
        setStats(statsFor(uploads, found));
        setState("ready");
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof ApiError && err.status === 404
            ? "این آلبوم پیدا نشد."
            : "نتوانستیم آلبوم را باز کنیم. اینترنت‌تان را بررسی کنید.",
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

  const uploadHref = `/demo/${slug}`;

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line/70">
        <Container size="lg" className="flex h-16 items-center justify-between">
          <Logo />
          <ButtonLink href={uploadHref} size="sm">
            <Camera className="h-4 w-4" />
            فرستادن عکس
          </ButtonLink>
        </Container>
      </header>

      {state === "loading" ? <PageLoading label="در حال باز کردن آلبوم…" /> : null}
      {state === "error" ? <LoadError message={error} onRetry={retry} /> : null}

      {state === "ready" && event && stats ? (
        <main className="pb-24">
          <section className="grain relative overflow-hidden pt-12 pb-12 sm:pt-16">
            <FloatingDecor items={DECOR} />

            <Container size="md" className="relative text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-bold text-ink-soft">
                آلبوم زندهٔ جشن
              </span>

              <h1 className="display mt-6 text-[clamp(2.2rem,9vw,4.2rem)]">
                {event.coupleNames}
              </h1>

              <p className="mt-4 text-sm text-ink-soft">
                {faDate(event.eventDate)} · {event.venueName}
              </p>

              <dl className="mx-auto mt-9 flex max-w-md items-stretch justify-center gap-3">
                <Stat value={fa(stats.photos)} label="عکس" />
                <Stat value={fa(stats.guests)} label="مهمان" />
                <Stat value={fa(stats.tables)} label="میز" />
              </dl>
            </Container>
          </section>

          <Container size="lg">
            <GalleryGrid photos={photos} uploadHref={uploadHref} />
          </Container>

          {photos.length > 0 ? (
            <Container size="sm" className="mt-16 text-center">
              <p className="text-ink-soft">شما هم عکسی از این جشن دارید؟</p>
              <Link
                href={uploadHref}
                className="mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-blush px-7 font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,46,126,0.85)] transition hover:bg-blush-deep"
              >
                <Camera className="h-4.5 w-4.5" />
                افزودن به آلبوم
              </Link>
            </Container>
          ) : null}
        </main>
      ) : null}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex-1 rounded-2xl border border-line bg-paper px-4 py-4">
      <dt className="text-2xl font-black sm:text-3xl">{value}</dt>
      <dd className="mt-1 text-xs text-ink-soft">{label}</dd>
    </div>
  );
}
