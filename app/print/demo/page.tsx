import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PrintButton } from "@/components/print/PrintButton";
import { TableCard } from "@/components/print/TableCard";
import { Container } from "@/components/ui/Container";
import { DEMO_EVENT } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "کارت‌های میز",
  robots: { index: false, follow: false },
};

const CARDS_ON_SHEET = 6;

export default function PrintDemoPage() {
  const tables = Array.from(
    { length: Math.min(CARDS_ON_SHEET, DEMO_EVENT.tableCount) },
    (_, i) => i + 1,
  );

  return (
    <div className="min-h-dvh bg-cream">
      {/* screen-only toolbar */}
      <div className="no-print border-b border-line bg-paper/70 backdrop-blur">
        <Container size="lg" className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <Link
              href={`/admin/events/${DEMO_EVENT.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
            >
              <ArrowRight className="h-4 w-4" />
              بازگشت به پنل
            </Link>
            <h1 className="mt-2 text-2xl font-black">کارت‌های میز برای چاپ</h1>
            <p className="mt-1.5 text-sm text-ink-soft">
              روی کاغذ A4 چاپ کنید، کارت‌ها را جدا کنید و روی میزها بگذارید.
            </p>
          </div>

          <PrintButton />
        </Container>
      </div>

      {/* the sheet */}
      <Container size="lg" className="py-10 print:p-0">
        <div className="print-sheet mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 print:max-w-none print:gap-0">
          {tables.map((table) => (
            <TableCard
              key={table}
              slug={DEMO_EVENT.slug}
              table={table}
              coupleNames={DEMO_EVENT.coupleNames}
              venueName={DEMO_EVENT.venueName}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
