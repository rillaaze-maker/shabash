"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect } from "react";

import { fa, faRelative } from "@/lib/format";
import { resolveImageUrl } from "@/lib/paths";
import type { Upload } from "@/lib/types";

interface LightboxProps {
  photos: Upload[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const photo = open ? photos[index] : null;

  const go = useCallback(
    (delta: number) => {
      if (index === null || photos.length === 0) return;
      onNavigate((index + delta + photos.length) % photos.length);
    },
    [index, photos.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // RTL: the next photo lives to the left, the previous to the right.
      if (e.key === "ArrowLeft") go(1);
      if (e.key === "ArrowRight") go(-1);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, go, onClose]);

  return (
    <AnimatePresence>
      {open && photo ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="نمایش عکس"
        >
          <button
            onClick={onClose}
            aria-label="بستن"
            className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/22 sm:top-6 sm:left-6"
          >
            <X className="h-5 w-5" />
          </button>

          <span className="absolute top-6 right-5 text-sm font-medium text-white/70 sm:right-8">
            {fa(index + 1)} از {fa(photos.length)}
          </span>

          {photos.length > 1 ? (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="عکس بعدی"
                className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/22 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="عکس قبلی"
                className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/22 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          ) : null}

          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            className="max-h-full w-full max-w-3xl rounded-[14px] bg-paper p-3 pb-3 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveImageUrl(photo.imageUrl)}
              alt={photo.guestName ? `عکس از ${photo.guestName}` : "عکسی از جشن"}
              className="max-h-[68dvh] w-full rounded-[6px] object-contain"
            />
            <figcaption className="flex items-center justify-between gap-3 px-2 pt-3">
              <span className="text-[0.95rem] font-bold">
                {photo.guestName ?? "مهمان عزیز"}
              </span>
              <span className="text-xs font-medium text-ink-soft">
                {photo.tableNumber ? `میز ${fa(photo.tableNumber)} · ` : ""}
                {faRelative(photo.createdAt)}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
