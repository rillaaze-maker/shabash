"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Camera,
  Check,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { Burst, Heart, Spark } from "@/components/decor/Shapes";
import { Button } from "@/components/ui/Button";
import { createUpload } from "@/lib/data";
import { cx, fa, faFileSize } from "@/lib/format";
import { prepareImage } from "@/lib/image";
import type { WeddingEvent } from "@/lib/types";

type ItemStatus = "preparing" | "queued" | "uploading" | "done" | "error";

interface QueueItem {
  id: string;
  file: File;
  previewUrl: string;
  aspectRatio: number;
  progress: number;
  status: ItemStatus;
  error?: string;
}

export function UploadPanel({
  event,
  galleryHref,
  initialTable,
  onUploaded,
}: {
  event: WeddingEvent;
  galleryHref: string;
  initialTable: string;
  onUploaded?: (count: number) => void;
}) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [guestName, setGuestName] = useState("");
  const [tableNumber, setTableNumber] = useState(initialTable);
  const [dragging, setDragging] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentCount, setSentCount] = useState<number | null>(null);

  const galleryInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(async (files: FileList | null) => {
    if (!files?.length) return;

    const images = [...files].filter((file) => file.type.startsWith("image/"));
    if (images.length === 0) return;

    const placeholders: QueueItem[] = images.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      previewUrl: "",
      aspectRatio: 0.75,
      progress: 0,
      status: "preparing",
    }));

    setQueue((current) => [...current, ...placeholders]);

    // Downscale in the background so the grid appears instantly.
    await Promise.all(
      placeholders.map(async (placeholder) => {
        const prepared = await prepareImage(placeholder.file);
        setQueue((current) =>
          current.map((item) =>
            item.id === placeholder.id
              ? {
                  ...item,
                  file: prepared.file,
                  previewUrl: prepared.previewUrl,
                  aspectRatio: prepared.aspectRatio,
                  status: "queued",
                }
              : item,
          ),
        );
      }),
    );
  }, []);

  const removeItem = (id: string) => {
    setQueue((current) => {
      const target = current.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return current.filter((item) => item.id !== id);
    });
  };

  const send = async () => {
    const pending = queue.filter(
      (item) => item.status === "queued" || item.status === "error",
    );
    if (pending.length === 0 || sending) return;

    setSending(true);
    let succeeded = 0;

    for (const item of pending) {
      setQueue((current) =>
        current.map((q) =>
          q.id === item.id
            ? { ...q, status: "uploading", progress: 0, error: undefined }
            : q,
        ),
      );

      try {
        await createUpload({
          event,
          file: item.file,
          guestName: guestName.trim() ? guestName.trim().slice(0, 40) : null,
          tableNumber: Number.parseInt(tableNumber, 10) || null,
          aspectRatio: item.aspectRatio,
          onProgress: (percent) =>
            setQueue((current) =>
              current.map((q) => (q.id === item.id ? { ...q, progress: percent } : q)),
            ),
        });

        succeeded += 1;
        setQueue((current) =>
          current.map((q) =>
            q.id === item.id ? { ...q, status: "done", progress: 100 } : q,
          ),
        );
      } catch (error) {
        setQueue((current) =>
          current.map((q) =>
            q.id === item.id
              ? {
                  ...q,
                  status: "error",
                  error: error instanceof Error ? error.message : "خطا",
                }
              : q,
          ),
        );
      }
    }

    setSending(false);
    if (succeeded > 0) {
      setSentCount(succeeded);
      onUploaded?.(succeeded);
    }
  };

  const reset = () => {
    queue.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    });
    setQueue([]);
    setSentCount(null);
  };

  const readyCount = queue.filter(
    (item) => item.status === "queued" || item.status === "error",
  ).length;
  const failedCount = queue.filter((item) => item.status === "error").length;

  if (sentCount !== null) {
    return (
      <SuccessState
        count={sentCount}
        coupleNames={event.coupleNames}
        galleryHref={galleryHref}
        onMore={reset}
      />
    );
  }

  return (
    <div className="rounded-card border border-line bg-paper p-5 shadow-soft sm:p-8">
      {/* who is sending */}
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="text-sm font-bold">اسم شما (اختیاری)</span>
          <input
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="مثلاً: مهسا"
            maxLength={40}
            className="mt-2 h-12 w-full rounded-2xl border border-line px-4 text-[0.95rem] transition-colors placeholder:text-ink-soft/50 focus:border-blush focus:outline-none"
          />
        </label>

        <label className="block sm:w-32">
          <span className="text-sm font-bold">شمارهٔ میز</span>
          <input
            value={tableNumber}
            onChange={(e) => setTableNumber(e.target.value.replace(/\D/g, ""))}
            inputMode="numeric"
            placeholder="—"
            maxLength={3}
            className="mt-2 h-12 w-full rounded-2xl border border-line px-4 text-center text-[0.95rem] transition-colors placeholder:text-ink-soft/50 focus:border-blush focus:outline-none"
          />
        </label>
      </div>

      {/* dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void addFiles(e.dataTransfer.files);
        }}
        className={cx(
          "mt-6 rounded-[1.5rem] border-2 border-dashed p-7 text-center transition-all duration-300 sm:p-10",
          dragging
            ? "scale-[1.01] border-blush bg-blush-mist"
            : "border-line bg-cream/50",
        )}
      >
        <motion.div
          animate={dragging ? { scale: 1.12, rotate: -6 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-paper shadow-soft"
        >
          <ImagePlus className="h-6 w-6 text-blush" />
        </motion.div>

        <p className="mt-5 text-lg font-black">عکس‌هایتان را اینجا بگذارید</p>
        <p className="mt-1.5 text-sm text-ink-soft">
          می‌توانید چند عکس را با هم انتخاب کنید
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => galleryInput.current?.click()} size="md">
            <ImagePlus className="h-4.5 w-4.5" />
            انتخاب عکس
          </Button>
          <Button
            onClick={() => cameraInput.current?.click()}
            variant="secondary"
            size="md"
            className="sm:hidden"
          >
            <Camera className="h-4.5 w-4.5" />
            گرفتن عکس
          </Button>
        </div>

        <input
          ref={galleryInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <input
          ref={cameraInput}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(e) => {
            void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ink-soft">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        بدون نصب اپلیکیشن و بدون ثبت‌نام — عکس‌ها فقط در آلبوم همین جشن دیده
        می‌شوند.
      </p>

      {/* queue */}
      <AnimatePresence>
        {queue.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-8 flex items-center justify-between">
              <h3 className="font-black">
                {fa(queue.length)} عکس انتخاب شد
              </h3>
              {failedCount > 0 ? (
                <span className="flex items-center gap-1.5 text-xs font-bold text-blush-deep">
                  <AlertCircle className="h-4 w-4" />
                  {fa(failedCount)} عکس ارسال نشد
                </span>
              ) : null}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              <AnimatePresence mode="popLayout">
                {queue.map((item) => (
                  <QueueCard key={item.id} item={item} onRemove={removeItem} />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* action */}
      <AnimatePresence>
        {readyCount > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mt-7"
          >
            <Button
              onClick={send}
              disabled={sending}
              size="lg"
              className="w-full"
            >
              {sending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  در حال فرستادن…
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  فرستادن {fa(readyCount)} عکس
                </>
              )}
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function QueueCard({
  item,
  onRemove,
}: {
  item: QueueItem;
  onRemove: (id: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25 }}
      className="relative rounded-[10px] bg-paper p-2 pb-2.5 shadow-polaroid"
    >
      <div className="relative aspect-square overflow-hidden rounded-[4px] bg-cream-deep">
        {item.previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.previewUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="skeleton h-full w-full" />
        )}

        {/* progress veil */}
        <AnimatePresence>
          {item.status === "uploading" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/55 backdrop-blur-[2px]"
            >
              <span className="text-sm font-black text-white">
                {fa(item.progress)}٪
              </span>
              <div className="h-1 w-3/5 overflow-hidden rounded-full bg-white/25">
                <motion.div
                  className="h-full rounded-full bg-white"
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            </motion.div>
          ) : null}

          {item.status === "done" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-ink/35"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                <Check className="h-5 w-5 text-sage" strokeWidth={3} />
              </span>
            </motion.div>
          ) : null}

          {item.status === "error" ? (
            <div className="absolute inset-0 flex items-center justify-center bg-blush/25 p-2 text-center">
              <span className="rounded-lg bg-white/95 px-2 py-1 text-[0.7rem] font-bold text-blush-deep">
                {item.error}
              </span>
            </div>
          ) : null}
        </AnimatePresence>

        {item.status === "queued" || item.status === "error" ? (
          <button
            onClick={() => onRemove(item.id)}
            aria-label="حذف عکس"
            className="absolute top-1.5 left-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-ink/55 text-white opacity-0 backdrop-blur transition hover:bg-ink/75 focus-visible:opacity-100 group-hover:opacity-100 sm:opacity-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      <p className="truncate px-0.5 pt-2 text-[0.7rem] text-ink-soft">
        {item.status === "preparing" ? "در حال آماده‌سازی…" : faFileSize(item.file.size)}
      </p>
    </motion.div>
  );
}

function SuccessState({
  count,
  coupleNames,
  galleryHref,
  onMore,
}: {
  count: number;
  coupleNames: string;
  galleryHref: string;
  onMore: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-card border border-line bg-paper px-6 py-14 text-center shadow-soft sm:px-10"
    >
      <ConfettiBurst />

      <motion.div
        initial={{ scale: 0.4, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
        className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blush-mist"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.32 }}
        >
          <Check className="h-10 w-10 text-blush" strokeWidth={3} />
        </motion.span>
      </motion.div>

      <h3 className="relative mt-7 text-2xl font-black sm:text-3xl">
        {fa(count)} عکس شما ثبت شد
      </h3>
      <p className="relative mx-auto mt-4 max-w-sm leading-8 text-ink-soft">
        ممنون که این لحظه را با {coupleNames} قسمت کردید. عکس‌هایتان همین حالا در
        آلبوم جشن دیده می‌شود.
      </p>

      <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={galleryHref}
          className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-blush px-8 font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,46,126,0.85)] transition hover:bg-blush-deep sm:w-auto"
        >
          دیدن آلبوم جشن
        </Link>
        <Button onClick={onMore} variant="secondary" size="lg" className="w-full sm:w-auto">
          فرستادن عکس بیشتر
        </Button>
      </div>
    </motion.div>
  );
}

/** A short, one-shot celebration — fires once and settles. */
function ConfettiBurst() {
  const pieces = [
    { Shape: Burst, className: "text-blush", x: -120, y: -40, size: 20, delay: 0.15 },
    { Shape: Spark, className: "text-butter", x: 130, y: -30, size: 16, delay: 0.2 },
    { Shape: Burst, className: "text-sky", x: -80, y: 60, size: 14, delay: 0.28 },
    { Shape: Heart, className: "text-blush/70", x: 95, y: 70, size: 14, delay: 0.24 },
    { Shape: Spark, className: "text-lilac", x: -150, y: 90, size: 12, delay: 0.34 },
    { Shape: Burst, className: "text-tangerine", x: 160, y: 100, size: 12, delay: 0.3 },
  ];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {pieces.map((piece, i) => (
        <motion.div
          key={i}
          className={cx("absolute left-1/2 top-16", piece.className)}
          style={{ width: piece.size, height: piece.size }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 1, 0.9],
            x: piece.x,
            y: piece.y,
            scale: 1,
            rotate: piece.x > 0 ? 120 : -120,
          }}
          transition={{ duration: 1.1, delay: piece.delay, ease: [0.16, 1, 0.3, 1] }}
        >
          <piece.Shape className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
