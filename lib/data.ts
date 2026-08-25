"use client";

import { ApiError, apiGet, apiPost, apiUpload } from "./api";
import {
  demoCreateUpload,
  demoDelete,
  demoEvent,
  demoLogin,
  demoPhotos,
  demoSetStatus,
} from "./demo-store";
import { DEMO_SLUG } from "./demo-data";
import { DEMO_MODE } from "./mode";
import type { EventStats, Upload, UploadStatus, WeddingEvent } from "./types";

/* ------------------------------------------------------------------ *
 * Wire format — snake_case from PHP, camelCase in the app.
 * ------------------------------------------------------------------ */

interface EventPayload {
  slug: string;
  title: string;
  couple_names: string;
  event_date: string;
  venue_name: string;
  table_count: number;
  photo_count?: number;
  guest_count?: number;
  hidden_count?: number;
}

interface PhotoPayload {
  id: string;
  event_slug: string;
  image_url: string;
  guest_name: string | null;
  table_number: number | null;
  status: UploadStatus;
  aspect_ratio: number;
  created_at: string;
}

const toEvent = (row: EventPayload): WeddingEvent => ({
  id: row.slug,
  slug: row.slug,
  title: row.title,
  coupleNames: row.couple_names,
  eventDate: row.event_date,
  venueName: row.venue_name,
  coverImageUrl: null,
  isPublic: true,
  tableCount: Number(row.table_count) || 12,
  createdAt: row.event_date,
});

const toUpload = (row: PhotoPayload): Upload => ({
  id: row.id,
  eventId: row.event_slug,
  imageUrl: row.image_url,
  thumbUrl: null,
  guestName: row.guest_name,
  tableNumber: row.table_number === null ? null : Number(row.table_number),
  status: row.status,
  aspectRatio: Number(row.aspect_ratio) || 0.75,
  createdAt: row.created_at,
});

/* ------------------------------------------------------------------ *
 * Reads
 * ------------------------------------------------------------------ */

export interface EventWithPhotos {
  event: WeddingEvent;
  photos: Upload[];
}

/** One round trip for the event and its photos — the guest page needs both. */
export async function getEventWithPhotos(
  slug: string,
  token?: string | null,
): Promise<EventWithPhotos> {
  if (DEMO_MODE) {
    const event = demoEvent(slug);
    if (!event) throw new ApiError("این مراسم پیدا نشد.", 404);
    return { event, photos: demoPhotos(Boolean(token)) };
  }

  const data = await apiGet<{ event: EventPayload; photos: PhotoPayload[] }>(
    "photos.php",
    token ? { slug, token } : { slug },
  );

  return {
    event: toEvent(data.event),
    photos: data.photos.map(toUpload),
  };
}

export interface AdminEventSummary {
  event: WeddingEvent;
  stats: EventStats;
}

export async function listAdminEvents(
  token: string,
): Promise<AdminEventSummary[]> {
  if (DEMO_MODE) {
    const event = demoEvent(DEMO_SLUG);
    if (!event) return [];
    return [{ event, stats: statsFor(demoPhotos(true), event) }];
  }

  const data = await apiGet<{ events: EventPayload[] }>("admin.php", { token });

  return data.events.map((row) => ({
    event: toEvent(row),
    stats: {
      photos: row.photo_count ?? 0,
      guests: row.guest_count ?? 0,
      tables: Number(row.table_count) || 12,
      hidden: row.hidden_count ?? 0,
    },
  }));
}

export function statsFor(uploads: Upload[], event: WeddingEvent): EventStats {
  const visible = uploads.filter((u) => u.status === "approved");
  const guests = new Set(
    visible.map((u) => u.guestName?.trim() || `میز ${u.tableNumber ?? "?"}`),
  );
  return {
    photos: visible.length,
    guests: guests.size,
    tables: event.tableCount,
    hidden: uploads.length - visible.length,
  };
}

/* ------------------------------------------------------------------ *
 * Writes
 * ------------------------------------------------------------------ */

export interface NewUpload {
  event: WeddingEvent;
  file: File;
  guestName: string | null;
  tableNumber: number | null;
  aspectRatio: number;
  onProgress?: (percent: number) => void;
}

export async function createUpload(input: NewUpload): Promise<Upload> {
  if (DEMO_MODE) return demoCreateUpload(input);

  const form = new FormData();
  form.append("slug", input.event.slug);
  form.append("file", input.file);
  form.append("guestName", input.guestName ?? "");
  form.append("tableNumber", input.tableNumber ? String(input.tableNumber) : "");
  form.append("aspectRatio", String(input.aspectRatio));

  const data = await apiUpload<{ photo: PhotoPayload }>(
    "photos.php",
    form,
    input.onProgress,
  );

  return toUpload(data.photo);
}

export async function setUploadStatus(
  token: string,
  id: string,
  status: UploadStatus,
): Promise<void> {
  if (DEMO_MODE) return demoSetStatus(id, status);
  await apiPost("admin.php", { action: "status", token, id, status });
}

export async function deleteUpload(token: string, id: string): Promise<void> {
  if (DEMO_MODE) return demoDelete(id);
  await apiPost("admin.php", { action: "delete", token, id });
}

/** Verifies the password on the server and returns a session token. */
export async function adminLogin(password: string): Promise<string> {
  if (DEMO_MODE) return demoLogin(password);

  const data = await apiPost<{ token: string }>("admin.php", {
    action: "login",
    password,
  });
  return data.token;
}
