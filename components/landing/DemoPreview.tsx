"use client";

import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

import { QrCode } from "@/components/QrCode";
import { Polaroid } from "@/components/gallery/Polaroid";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DEMO_SLUG } from "@/lib/demo-data";

const PREVIEW = [
  { src: "/demo/moment-02.svg", caption: "امیر", meta: "میز ۷", ratio: 1.33, tilt: -2 },
  { src: "/demo/moment-08.svg", caption: "شیرین", meta: "میز ۲", ratio: 0.75, tilt: 1.6 },
  { src: "/demo/moment-05.svg", caption: "سعید", meta: "میز ۵", ratio: 1.5, tilt: 1.2 },
  { src: "/demo/moment-11.svg", caption: "آرش", meta: "میز ۵", ratio: 1.22, tilt: -1.5 },
  { src: "/demo/moment-07.svg", caption: "نگار", meta: "میز ۹", ratio: 1, tilt: 2 },
  { src: "/demo/moment-12.svg", caption: "مامان‌بزرگ", meta: "میز ۱", ratio: 0.75, tilt: -1.8 },
];

export function DemoPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container size="lg">
        <Reveal className="text-center">
          <Eyebrow>یک نگاه به محصول</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2rem,5.5vw,3.5rem)]">
            همین حالا دمو را باز کنید
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-9 text-ink-soft">
            کد روبه‌رو را با گوشی‌تان اسکن کنید تا دقیقاً چیزی را ببینید که
            مهمان‌ها سر میز می‌بینند.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-14">
          <div className="relative">
            {/* browser chrome */}
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-lift">
              <div className="flex items-center gap-3 border-b border-line bg-cream/60 px-5 py-3.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-blush/45" />
                  <span className="h-2.5 w-2.5 rounded-full bg-butter" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sage/70" />
                </div>
                <div
                  dir="ltr"
                  className="mx-auto max-w-full truncate rounded-full bg-paper px-4 py-1 text-xs font-medium text-ink-soft"
                >
                  shabash.app/demo/{DEMO_SLUG}/gallery
                </div>
              </div>

              <div className="bg-cream px-5 py-8 sm:px-10 sm:py-12">
                <div className="text-center">
                  <p className="text-xs font-bold text-ink-soft">آلبوم زندهٔ جشن</p>
                  <p className="mt-1.5 text-2xl font-black sm:text-3xl">
                    زینب‌خانم و سیدپارسا
                  </p>
                </div>

                <div className="mt-8 columns-2 gap-3 sm:columns-3 sm:gap-4">
                  {PREVIEW.map((item, i) => (
                    <motion.div
                      key={item.src}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mb-3 break-inside-avoid sm:mb-4"
                    >
                      <Polaroid
                        src={item.src}
                        alt="عکسی از جشن"
                        caption={item.caption}
                        meta={item.meta}
                        aspectRatio={item.ratio}
                        tilt={item.tilt}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* the physical table card, floating over the browser */}
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: -5 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 130, damping: 18, delay: 0.3 }}
              className="absolute -bottom-8 left-2 hidden w-52 rounded-3xl border border-line bg-paper p-5 text-center shadow-lift sm:block lg:-bottom-10 lg:left-8 lg:w-60"
            >
              <p className="text-[0.7rem] font-bold text-ink-soft">میز شمارهٔ ۷</p>
              <p className="mt-1 text-base font-black">عکس‌هایتان را بفرستید</p>
              <div className="mx-auto mt-3 w-full rounded-xl border border-line p-2">
                <QrCode path={`/demo/${DEMO_SLUG}?t=7`} size={256} alt="کد QR میز ۷" />
              </div>
              <p className="mt-2.5 text-[0.7rem] leading-6 text-ink-soft">
                اسکن کنید — بدون نصب اپ
              </p>
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-20 flex flex-col items-center justify-center gap-3 sm:mt-16 sm:flex-row">
            <ButtonLink href={`/demo/${DEMO_SLUG}`} size="lg" className="w-full sm:w-auto">
              صفحهٔ مهمان
              <ArrowLeft className="h-4.5 w-4.5" />
            </ButtonLink>
            <ButtonLink
              href={`/demo/${DEMO_SLUG}/gallery`}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              دیدن آلبوم
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
