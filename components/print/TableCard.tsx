"use client";

import { Burst, Spark } from "@/components/decor/Shapes";
import { QrCode } from "@/components/QrCode";
import { fa } from "@/lib/format";

/**
 * One physical card for a table. Sized to sit comfortably two-up on A4 and to
 * be readable from across the table.
 */
export function TableCard({
  slug,
  table,
  coupleNames,
  venueName,
}: {
  slug: string;
  table: number;
  coupleNames: string;
  venueName: string;
}) {
  return (
    <article className="print-card relative flex flex-col items-center overflow-hidden rounded-3xl border border-line bg-white px-6 py-8 text-center shadow-soft print:rounded-none print:shadow-none">
      <Burst
        className="absolute -top-3 -right-3 h-14 w-14 text-blush-mist"
        aria-hidden
      />
      <Spark
        className="absolute bottom-3 left-4 h-6 w-6 text-cream-deep"
        aria-hidden
      />

      <p className="relative text-[0.7rem] font-bold text-ink-soft">
        {venueName}
      </p>
      <p className="relative mt-1 text-lg font-black">{coupleNames}</p>

      <div className="relative mt-5 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-black text-cream">
        میز شمارهٔ {fa(table)}
      </div>

      <p className="relative mt-6 text-xl leading-8 font-black">
        عکس‌هایتان را با ما قسمت کنید
      </p>
      <p className="relative mt-2 text-[0.8rem] leading-6 text-ink-soft">
        کد زیر را با دوربین گوشی اسکن کنید
      </p>

      <div className="relative mt-5 w-36 rounded-2xl border border-line p-2.5">
        <QrCode
          path={`/demo/${slug}?t=${table}`}
          size={384}
          alt={`کد QR میز ${fa(table)}`}
        />
      </div>

      <p className="relative mt-4 text-[0.72rem] font-bold text-ink-soft">
        بدون نصب اپلیکیشن · بدون ثبت‌نام
      </p>

      <p className="relative mt-4 text-[0.65rem] text-ink-soft/70">شاباش</p>
    </article>
  );
}
