"use client";

import { DEMO_EVENT, DEMO_UPLOADS } from "./demo-data";
import type { Upload, UploadStatus, WeddingEvent } from "./types";

/**
 * Stand-in backend for the static demo build (GitHub Pages).
 *
 * State lives in module memory: it survives moving between pages, and resets
 * on a hard reload. That is the honest behaviour for a showcase link — no
 * server means no shared album.
 */

const PASSWORD = process.env.NEXT_PUBLIC_DEMO_ADMIN_PASSWORD ?? "shabash";
const TOKEN = "demo-session";

const event: WeddingEvent = { ...DEMO_EVENT, id: DEMO_EVENT.slug };

/**
 * Seed timestamps are relative to when the page loaded, spread back over the
 * evening. They must always sit in the past, or a visitor's fresh upload sorts
 * below them — which is exactly the moment the demo exists to show off.
 */
const photos: Upload[] = DEMO_UPLOADS.map((photo, index) => ({
  ...photo,
  eventId: event.id,
  createdAt: new Date(Date.now() - (8 + index * 17) * 60_000).toISOString(),
}));

const newestFirst = (a: Upload, b: Upload) =>
  Date.parse(b.createdAt) - Date.parse(a.createdAt);

export function demoEvent(slug: string): WeddingEvent | null {
  return slug === event.slug ? event : null;
}

export function demoPhotos(includeHidden: boolean): Upload[] {
  return photos
    .filter((p) => includeHidden || p.status === "approved")
    .sort(newestFirst);
}

export function demoCreateUpload(input: {
  file: File;
  guestName: string | null;
  tableNumber: number | null;
  aspectRatio: number;
  onProgress?: (percent: number) => void;
}): Upload {
  input.onProgress?.(100);

  const upload: Upload = {
    id: `demo-${crypto.randomUUID()}`,
    eventId: event.id,
    imageUrl: URL.createObjectURL(input.file),
    thumbUrl: null,
    guestName: input.guestName,
    tableNumber: input.tableNumber,
    status: "approved",
    aspectRatio: input.aspectRatio,
    createdAt: new Date().toISOString(),
  };

  photos.unshift(upload);
  return upload;
}

export function demoSetStatus(id: string, status: UploadStatus): void {
  const photo = photos.find((p) => p.id === id);
  if (photo) photo.status = status;
}

export function demoDelete(id: string): void {
  const index = photos.findIndex((p) => p.id === id);
  if (index !== -1) photos.splice(index, 1);
}

export function demoLogin(password: string): string {
  if (password !== PASSWORD) {
    throw new Error("رمز عبور درست نیست.");
  }
  return TOKEN;
}
