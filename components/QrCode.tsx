"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

import { cx } from "@/lib/format";
import { siteUrl } from "@/lib/paths";

/**
 * Renders a scannable QR for a path on this deployment. Paths are resolved
 * against the current origin at runtime, so the same code works on localhost,
 * a preview URL and production without configuration.
 */
export function QrCode({
  path,
  size = 512,
  className,
  alt = "کد QR",
}: {
  path: string;
  size?: number;
  className?: string;
  alt?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const url = path.startsWith("http") ? path : siteUrl(path);

    let active = true;
    QRCode.toDataURL(url, {
      width: size,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#16120f", light: "#ffffff" },
    })
      .then((dataUrl) => {
        if (active) setSrc(dataUrl);
      })
      .catch(() => {
        if (active) setSrc(null);
      });

    return () => {
      active = false;
    };
  }, [path, size]);

  if (!src) {
    return (
      <div
        className={cx("skeleton aspect-square w-full rounded-lg", className)}
        aria-hidden
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={cx("aspect-square w-full", className)} />;
}
