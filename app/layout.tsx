import type { Metadata, Viewport } from "next";

import { DemoNotice } from "@/components/DemoNotice";
import { MotionProvider } from "@/components/MotionProvider";
import { BASE_PATH } from "@/lib/paths";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "شاباش — آلبوم زندهٔ عروسی",
    template: "%s | شاباش",
  },
  description:
    "روی هر میز یک کد QR؛ مهمان‌ها عکس‌هایشان را می‌فرستند و در پایان شب یک آلبوم زنده از جشن شما ساخته می‌شود. بدون نصب اپلیکیشن.",
  keywords: ["آلبوم عروسی", "تالار عروسی", "اشتراک عکس", "QR", "عروسی"],
  openGraph: {
    title: "شاباش — آلبوم زندهٔ عروسی",
    description:
      "روی هر میز یک کد QR، در پایان شب یک آلبوم زنده از تمام لحظه‌های جشن.",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf2e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* The two weights that carry the page; the rest load on demand. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={`${BASE_PATH}/fonts/dana/Dana-Regular.woff2`}
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={`${BASE_PATH}/fonts/dana/Dana-Black.woff2`}
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={`${BASE_PATH}/fonts/dana.css`} />
      </head>
      <body className="min-h-dvh bg-cream text-ink antialiased">
        <DemoNotice />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
