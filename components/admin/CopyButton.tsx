"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cx } from "@/lib/format";
import { siteUrl } from "@/lib/paths";

/** Copies an absolute URL for the given path and confirms it inline. */
export function CopyButton({
  path,
  label,
  className,
}: {
  path: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const url = path.startsWith("http") ? path : siteUrl(path);

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard API needs a secure context; fall back to a temp selection.
      const field = document.createElement("textarea");
      field.value = url;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      onClick={copy}
      className={cx(
        "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-all duration-200",
        copied
          ? "border-sage/40 bg-sage/10 text-sage"
          : "border-line bg-paper text-ink hover:border-ink/25 hover:shadow-soft",
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" />
          کپی شد
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          {label}
        </>
      )}
    </button>
  );
}
