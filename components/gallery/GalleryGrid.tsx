"use client";

import { AnimatePresence, motion } from "motion/react";
import { Camera, ImageOff } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Polaroid } from "@/components/gallery/Polaroid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cx, fa, faRelative } from "@/lib/format";
import type { Upload } from "@/lib/types";

/** Resting tilts, cycled so neighbouring frames never lean the same way. */
const TILTS = [-1.8, 1.3, -0.9, 2, -1.4, 0.8, -2.1, 1.6];

export function GalleryGrid({
  photos,
  uploadHref,
}: {
  photos: Upload[];
  uploadHref: string;
}) {
  const [table, setTable] = useState<number | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tables = useMemo(() => {
    const set = new Set<number>();
    photos.forEach((p) => {
      if (p.tableNumber) set.add(p.tableNumber);
    });
    return [...set].sort((a, b) => a - b);
  }, [photos]);

  const visible = useMemo(
    () => (table === "all" ? photos : photos.filter((p) => p.tableNumber === table)),
    [photos, table],
  );

  if (photos.length === 0) {
    return <EmptyGallery uploadHref={uploadHref} />;
  }

  return (
    <div>
      {tables.length > 1 ? (
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip active={table === "all"} onClick={() => setTable("all")}>
            همهٔ عکس‌ها
            <span className="text-xs opacity-60">{fa(photos.length)}</span>
          </Chip>
          {tables.map((t) => (
            <Chip key={t} active={table === t} onClick={() => setTable(t)}>
              میز {fa(t)}
              <span className="text-xs opacity-60">
                {fa(photos.filter((p) => p.tableNumber === t).length)}
              </span>
            </Chip>
          ))}
        </div>
      ) : null}

      <motion.div layout className="columns-2 gap-4 sm:gap-5 lg:columns-3 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {visible.map((photo, i) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{
                duration: 0.5,
                delay: Math.min(i * 0.045, 0.5),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-4 break-inside-avoid sm:mb-5"
            >
              <Polaroid
                src={photo.imageUrl}
                alt={photo.guestName ? `عکس از ${photo.guestName}` : "عکسی از جشن"}
                caption={photo.guestName ?? "مهمان عزیز"}
                meta={
                  photo.tableNumber
                    ? `میز ${fa(photo.tableNumber)}`
                    : faRelative(photo.createdAt)
                }
                aspectRatio={photo.aspectRatio}
                tilt={TILTS[i % TILTS.length]}
                eager={i < 4}
                onClick={() =>
                  setLightboxIndex(visible.findIndex((p) => p.id === photo.id))
                }
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-line bg-paper/60 px-6 py-16 text-center">
          <ImageOff className="h-7 w-7 text-ink-soft" />
          <p className="font-bold">هنوز عکسی از این میز ثبت نشده</p>
          <button
            onClick={() => setTable("all")}
            className="text-sm font-bold text-blush hover:underline"
          >
            نمایش همهٔ عکس‌ها
          </button>
        </div>
      ) : null}

      <Lightbox
        photos={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-all duration-200",
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-paper text-ink-soft hover:border-ink/25 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function EmptyGallery({ uploadHref }: { uploadHref: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-md text-center"
    >
      <div className="mx-auto w-fit -rotate-2 rounded-[12px] bg-paper p-2.5 pb-3 shadow-polaroid">
        <div className="flex h-52 w-44 items-center justify-center rounded-[5px] border border-dashed border-line bg-cream-deep">
          <Camera className="h-9 w-9 text-ink-soft/50" />
        </div>
        <p className="pt-2.5 text-[0.9rem] font-bold text-ink-soft">اولین عکس؟</p>
      </div>

      <h3 className="mt-8 text-2xl font-black">آلبوم هنوز خالی است</h3>
      <p className="mt-3 leading-8 text-ink-soft">
        اولین نفری باشید که لحظه‌ای از این جشن را ثبت می‌کند. عکس شما بلافاصله
        اینجا برای همه دیده می‌شود.
      </p>
      <Link
        href={uploadHref}
        className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-blush px-7 font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,46,126,0.85)] transition hover:bg-blush-deep"
      >
        <Camera className="h-4.5 w-4.5" />
        فرستادن عکس
      </Link>
    </motion.div>
  );
}
