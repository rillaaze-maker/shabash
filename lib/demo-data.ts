import type { Upload, WeddingEvent } from "./types";

export const DEMO_SLUG = "zeinab-parsa";

export const DEMO_EVENT: WeddingEvent = {
  id: "11111111-1111-4111-8111-111111111111",
  slug: DEMO_SLUG,
  title: "جشن عروسی زینب‌خانم و سیدپارسا",
  coupleNames: "زینب‌خانم و سیدپارسا",
  eventDate: "2026-08-14",
  venueName: "تالار نمونه",
  coverImageUrl: "/demo/cover.svg",
  isPublic: true,
  tableCount: 12,
  createdAt: "2026-08-01T09:00:00.000Z",
};

// Names repeat on purpose: real guests send more than one photo each.
const GUESTS = [
  "مهسا",
  "امیر",
  "خاله زهرا",
  "سعید",
  "پریسا",
  "دایی محسن",
  "نگار",
  "امیر",
  "شیرین",
  null,
  "مهسا",
  "مامان‌بزرگ",
];

const RATIOS = [
  900 / 1200,
  1200 / 900,
  1,
  900 / 1200,
  1200 / 800,
  900 / 1100,
  1,
  900 / 1200,
  1200 / 900,
  900 / 1150,
  1100 / 900,
  900 / 1200,
];

const TABLES = [3, 7, 1, 12, 5, 3, 9, 7, 2, 11, 5, 1];

/**
 * Seeded gallery so the demo never opens on an empty room.
 * Timestamps are spread across the evening, newest first.
 */
export const DEMO_UPLOADS: Upload[] = Array.from({ length: 12 }, (_, i) => {
  const minutesAgo = 8 + i * 17;
  return {
    id: `demo-${String(i + 1).padStart(2, "0")}`,
    eventId: DEMO_EVENT.id,
    imageUrl: `/demo/moment-${String(i + 1).padStart(2, "0")}.svg`,
    thumbUrl: null,
    guestName: GUESTS[i],
    tableNumber: TABLES[i],
    status: i === 9 ? "hidden" : "approved",
    createdAt: new Date(
      Date.parse("2026-08-14T21:40:00.000Z") - minutesAgo * 60_000,
    ).toISOString(),
    aspectRatio: RATIOS[i],
  };
});
