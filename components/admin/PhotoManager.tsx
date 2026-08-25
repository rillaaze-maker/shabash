"use client";

import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, ImageOff, Loader2, Trash2, User } from "lucide-react";
import { useState } from "react";

import { deleteUpload, setUploadStatus } from "@/lib/data";
import { cx, fa, faDateTime } from "@/lib/format";
import { resolveImageUrl } from "@/lib/paths";
import type { Upload, UploadStatus } from "@/lib/types";

type Filter = "all" | "approved" | "hidden";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "approved", label: "منتشرشده" },
  { key: "hidden", label: "پنهان" },
];

export function PhotoManager({
  initial,
  token,
  onChanged,
}: {
  initial: Upload[];
  token: string;
  onChanged?: (photos: Upload[]) => void;
}) {
  const [photos, setPhotos] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");
  const [busy, setBusy] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visible = photos.filter((photo) =>
    filter === "all" ? true : photo.status === filter,
  );

  const toggle = async (photo: Upload) => {
    const next: UploadStatus = photo.status === "approved" ? "hidden" : "approved";
    setBusy(photo.id);
    setError(null);

    try {
      await setUploadStatus(token, photo.id, next);
    } catch {
      setBusy(null);
      setError("تغییر وضعیت انجام نشد. دوباره تلاش کنید.");
      return;
    }

    setBusy(null);
    setPhotos((current) => {
      const updated = current.map((p) =>
        p.id === photo.id ? { ...p, status: next } : p,
      );
      onChanged?.(updated);
      return updated;
    });
  };

  const remove = async (photo: Upload) => {
    if (confirming !== photo.id) {
      setConfirming(photo.id);
      setTimeout(
        () => setConfirming((c) => (c === photo.id ? null : c)),
        3500,
      );
      return;
    }

    setBusy(photo.id);
    setConfirming(null);
    setError(null);

    try {
      await deleteUpload(token, photo.id);
    } catch {
      setBusy(null);
      setError("حذف عکس انجام نشد. دوباره تلاش کنید.");
      return;
    }

    setBusy(null);
    setPhotos((current) => {
      const updated = current.filter((p) => p.id !== photo.id);
      onChanged?.(updated);
      return updated;
    });
  };

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-line bg-paper/60 px-6 py-16 text-center">
        <ImageOff className="h-7 w-7 text-ink-soft" />
        <p className="font-bold">هنوز عکسی برای این مراسم ثبت نشده</p>
        <p className="max-w-sm text-sm leading-7 text-ink-soft">
          به محض اینکه اولین مهمان کد میزش را اسکن کند، عکس‌ها همین‌جا نمایش داده
          می‌شوند.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {FILTERS.map((item) => {
            const count =
              item.key === "all"
                ? photos.length
                : photos.filter((p) => p.status === item.key).length;

            return (
              <button
                key={item.key}
                onClick={() => setFilter(item.key)}
                className={cx(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all duration-200",
                  filter === item.key
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-paper text-ink-soft hover:border-ink/25 hover:text-ink",
                )}
              >
                {item.label}
                <span className="text-xs opacity-60">{fa(count)}</span>
              </button>
            );
          })}
        </div>

        {error ? (
          <p className="text-sm font-bold text-blush-deep">{error}</p>
        ) : null}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((photo) => (
            <motion.article
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className={cx(
                "overflow-hidden rounded-2xl border bg-paper transition-colors",
                photo.status === "hidden"
                  ? "border-dashed border-line"
                  : "border-line",
              )}
            >
              <div className="relative aspect-square bg-cream-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveImageUrl(photo.imageUrl)}
                  alt=""
                  loading="lazy"
                  className={cx(
                    "h-full w-full object-cover transition-all duration-300",
                    photo.status === "hidden" && "opacity-35 grayscale",
                  )}
                />

                {photo.status === "hidden" ? (
                  <span className="absolute top-2 right-2 rounded-full bg-ink/80 px-2.5 py-1 text-[0.7rem] font-bold text-cream">
                    پنهان
                  </span>
                ) : null}

                {busy === photo.id ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/35">
                    <Loader2 className="h-6 w-6 animate-spin text-white" />
                  </div>
                ) : null}
              </div>

              <div className="p-3.5">
                <p className="flex items-center gap-1.5 truncate text-sm font-bold">
                  <User className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
                  {photo.guestName ?? "بدون نام"}
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  {photo.tableNumber ? `میز ${fa(photo.tableNumber)} · ` : ""}
                  {faDateTime(photo.createdAt)}
                </p>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => toggle(photo)}
                    disabled={busy === photo.id}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-line text-xs font-bold transition-colors hover:border-ink/25 disabled:opacity-50"
                  >
                    {photo.status === "approved" ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        پنهان کن
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        نمایش بده
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => remove(photo)}
                    disabled={busy === photo.id}
                    aria-label="حذف عکس"
                    className={cx(
                      "inline-flex h-9 items-center justify-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-all disabled:opacity-50",
                      confirming === photo.id
                        ? "border-blush bg-blush text-white"
                        : "border-line text-ink-soft hover:border-blush/40 hover:text-blush-deep",
                    )}
                  >
                    {confirming === photo.id ? (
                      "مطمئنید؟"
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 ? (
        <p className="py-14 text-center text-ink-soft">
          عکسی با این وضعیت وجود ندارد.
        </p>
      ) : null}
    </div>
  );
}
