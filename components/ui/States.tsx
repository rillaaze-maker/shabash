"use client";

import { motion } from "motion/react";
import { AlertCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Full-page skeleton used while the browser fetches from Supabase. */
export function PageLoading({ label = "در حال بارگذاری…" }: { label?: string }) {
  return (
    <Container size="md" className="py-24 text-center">
      <div className="mx-auto w-fit -rotate-2 rounded-[12px] bg-paper p-2.5 pb-3 shadow-polaroid">
        <div className="skeleton h-52 w-44 rounded-[5px]" />
        <div className="skeleton mt-2.5 h-4 w-24 rounded-full" />
      </div>
      <p className="mt-8 text-sm text-ink-soft">{label}</p>
    </Container>
  );
}

/** Shown when Supabase is unreachable — the one failure a guest might hit. */
export function LoadError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <Container size="sm" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card border border-line bg-paper px-6 py-14 text-center shadow-soft"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blush-mist">
          <AlertCircle className="h-6 w-6 text-blush" />
        </div>
        <h2 className="mt-6 text-xl font-black">اتصال برقرار نشد</h2>
        <p className="mx-auto mt-3 max-w-sm leading-8 text-ink-soft">
          {message}
        </p>
        <Button onClick={onRetry} size="lg" className="mt-7">
          <RefreshCw className="h-4.5 w-4.5" />
          تلاش دوباره
        </Button>
      </motion.div>
    </Container>
  );
}
