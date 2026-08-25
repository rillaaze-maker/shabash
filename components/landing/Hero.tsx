"use client";

import { motion } from "motion/react";
import { QrCode, Sparkles } from "lucide-react";

import { FloatingDecor, type DecorItem } from "@/components/decor/FloatingDecor";
import { Polaroid } from "@/components/gallery/Polaroid";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DEMO_SLUG } from "@/lib/demo-data";

const DECOR: DecorItem[] = [
  { shape: "burst", top: "12%", start: "8%", size: 34, className: "text-sky", rotate: -12 },
  { shape: "burst", top: "26%", start: "3%", size: 22, className: "text-blush", rotate: 20, hideOnMobile: true },
  { shape: "balloon", top: "8%", start: "22%", size: 30, className: "text-butter", rotate: -8, hideOnMobile: true },
  { shape: "spark", top: "48%", start: "12%", size: 26, className: "text-tangerine", rotate: 14, hideOnMobile: true },
  { shape: "burst", top: "10%", start: "84%", size: 30, className: "text-lilac", rotate: 18 },
  { shape: "note", top: "30%", start: "92%", size: 26, className: "text-tangerine", rotate: -14, hideOnMobile: true },
  { shape: "burst", top: "52%", start: "88%", size: 24, className: "text-blush", rotate: -20, hideOnMobile: true },
  { shape: "spark", top: "62%", start: "6%", size: 18, className: "text-lilac", rotate: 0, hideOnMobile: true },
  { shape: "heart", top: "40%", start: "96%", size: 18, className: "text-blush-mist", rotate: 12, hideOnMobile: true },
];

const FAN = [
  {
    src: "/demo/moment-04.svg",
    caption: "مهسا",
    meta: "میز ۳",
    tilt: -7,
    className: "w-24 sm:w-48 lg:w-56 z-0 translate-y-5",
  },
  {
    src: "/demo/moment-01.svg",
    caption: "زینب و پارسا",
    meta: "امشب",
    tilt: 1.5,
    className: "w-36 sm:w-60 lg:w-72 z-20 -mx-3 sm:-mx-6",
  },
  {
    src: "/demo/moment-06.svg",
    caption: "دایی محسن",
    meta: "میز ۷",
    tilt: 7,
    className: "w-24 sm:w-48 lg:w-56 z-10 translate-y-7",
  },
];

export function Hero() {
  return (
    <section className="grain relative overflow-hidden pt-10 pb-20 sm:pt-16 lg:pt-20">
      <FloatingDecor items={DECOR} />

      <Container size="lg" className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-bold text-ink-soft shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-blush" />
              ساخته‌شده برای تالارهای عروسی تهران
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-7 text-[clamp(2.4rem,8.2vw,6rem)]"
          >
            خاطرات عروسی،
            <br />
            از نگاه{" "}
            <span className="relative inline-block">
              همهٔ مهمان‌ها
              <Underline />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 max-w-2xl text-lg leading-9 text-ink-soft sm:text-xl sm:leading-10"
          >
            روی هر میز یک کد QR می‌گذارید. مهمان‌ها اسکن می‌کنند، عکس‌هایشان را
            می‌فرستند و در پایان شب یک آلبوم زنده از جشن ساخته می‌شود — بدون نصب
            هیچ اپلیکیشنی.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href={`/demo/${DEMO_SLUG}`} size="lg" className="w-full sm:w-auto">
              مشاهدهٔ دمو
            </ButtonLink>
            <ButtonLink
              href="/admin"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              پنل تالار
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-5 inline-flex items-center gap-2 text-sm text-ink-soft"
          >
            <QrCode className="h-4 w-4" />
            راه‌اندازی در کمتر از ۵ دقیقه، بدون اپلیکیشن و بدون ثبت‌نام مهمان‌ها
          </motion.p>
        </div>

        <div className="mt-16 flex items-start justify-center sm:mt-20">
          {FAN.map((item, i) => (
            <motion.div
              key={item.src}
              className={item.className}
              initial={{ opacity: 0, y: 46, rotate: item.tilt * 2.5, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 18,
                delay: 0.4 + i * 0.11,
              }}
            >
              <Polaroid
                src={item.src}
                alt="لحظه‌ای از جشن عروسی"
                caption={item.caption}
                meta={item.meta}
                aspectRatio={i === 1 ? 0.8 : 0.75}
                tilt={item.tilt}
                eager
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Hand-drawn underline that draws itself in under the headline. */
function Underline() {
  return (
    <motion.svg
      className="absolute inset-x-0 -bottom-2 h-3 w-full text-blush sm:-bottom-3 sm:h-4"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <motion.path
        d="M2 8.5C34 3.5 78 2 100 3.5c26 1.8 62 4 98 2"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.7, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}
