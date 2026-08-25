"use client";

import QRCode from "qrcode";
import { Download, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { CopyButton } from "@/components/admin/CopyButton";
import { QrCode } from "@/components/QrCode";
import { fa } from "@/lib/format";
import { siteUrl } from "@/lib/paths";

export function QrPanel({
  slug,
  tableCount,
}: {
  slug: string;
  tableCount: number;
}) {
  const [showAllTables, setShowAllTables] = useState(false);

  const eventPath = `/demo/${slug}`;
  const tables = Array.from({ length: tableCount }, (_, i) => i + 1);
  const shown = showAllTables ? tables : tables.slice(0, 6);

  const download = async (path: string, filename: string) => {
    const dataUrl = await QRCode.toDataURL(siteUrl(path), {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#16120f", light: "#ffffff" },
    });

    const anchor = document.createElement("a");
    anchor.href = dataUrl;
    anchor.download = filename;
    anchor.click();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
      {/* main event code */}
      <div className="rounded-card border border-line bg-paper p-6 text-center">
        <p className="text-sm font-black">کد QR مراسم</p>
        <p className="mt-1.5 text-xs leading-6 text-ink-soft">
          برای پوستر ورودی یا میز پذیرش
        </p>

        <div className="mx-auto mt-5 w-44 rounded-2xl border border-line p-3">
          <QrCode path={eventPath} alt="کد QR مراسم" />
        </div>

        <button
          onClick={() => download(eventPath, `shabash-${slug}.png`)}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-bold transition-colors hover:border-ink/25"
        >
          <Download className="h-4 w-4" />
          دانلود تصویر
        </button>
      </div>

      {/* per-table codes */}
      <div className="rounded-card border border-line bg-paper p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-black">کد هر میز</p>
            <p className="mt-1.5 text-xs leading-6 text-ink-soft">
              شمارهٔ میز روی عکس‌های ارسالی ثبت می‌شود.
            </p>
          </div>

          <Link
            href="/print/demo"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            <Printer className="h-4 w-4" />
            چاپ کارت‌های میز
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {shown.map((table) => (
            <button
              key={table}
              onClick={() =>
                download(`${eventPath}?t=${table}`, `shabash-${slug}-table-${table}.png`)
              }
              title={`دانلود کد میز ${fa(table)}`}
              className="group rounded-xl border border-line p-2 transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-soft"
            >
              <QrCode
                path={`${eventPath}?t=${table}`}
                size={192}
                alt={`کد QR میز ${fa(table)}`}
              />
              <span className="mt-1.5 block text-center text-[0.7rem] font-bold text-ink-soft">
                میز {fa(table)}
              </span>
            </button>
          ))}
        </div>

        {tables.length > 6 ? (
          <button
            onClick={() => setShowAllTables((v) => !v)}
            className="mt-5 text-sm font-bold text-blush transition-colors hover:text-blush-deep"
          >
            {showAllTables
              ? "نمایش کمتر"
              : `نمایش همهٔ ${fa(tables.length)} میز`}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function EventLinks({ slug }: { slug: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <CopyButton path={`/demo/${slug}`} label="کپی لینک صفحهٔ مهمان" />
      <CopyButton path={`/demo/${slug}/gallery`} label="کپی لینک آلبوم" />
    </div>
  );
}
