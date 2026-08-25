"use client";

import { FloatingDecor, type DecorItem } from "@/components/decor/FloatingDecor";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_SLUG } from "@/lib/demo-data";

const DECOR: DecorItem[] = [
  { shape: "burst", top: "16%", start: "10%", size: 30, className: "text-blush", rotate: -14 },
  { shape: "burst", top: "70%", start: "88%", size: 26, className: "text-butter", rotate: 16 },
  { shape: "spark", top: "24%", start: "86%", size: 22, className: "text-sky", hideOnMobile: true },
  { shape: "note", top: "72%", start: "12%", size: 24, className: "text-lilac", rotate: -12, hideOnMobile: true },
  { shape: "heart", top: "12%", start: "62%", size: 16, className: "text-blush/60", rotate: 10, hideOnMobile: true },
  { shape: "spark", top: "82%", start: "48%", size: 14, className: "text-tangerine", hideOnMobile: true },
];

export function FinalCta() {
  return (
    <section className="py-12 sm:py-16">
      <Container size="lg">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center sm:px-12 sm:py-24">
            <FloatingDecor items={DECOR} />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="display text-[clamp(2rem,6vw,3.8rem)] text-cream">
                شب عروسی یک‌بار اتفاق می‌افتد
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-lg leading-9 text-cream/65">
                بگذارید همهٔ لحظه‌هایش ثبت شود — از نگاه هر مهمانی که آن شب کنار
                شما بوده است.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href={`/demo/${DEMO_SLUG}`} size="lg" className="w-full sm:w-auto">
                  مشاهدهٔ دمو
                </ButtonLink>
                <ButtonLink
                  href="/admin"
                  size="lg"
                  variant="onDark"
                  className="w-full sm:w-auto"
                >
                  پنل تالار
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
