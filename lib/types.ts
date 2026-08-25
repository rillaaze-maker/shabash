export type UploadStatus = "approved" | "hidden";

export interface WeddingEvent {
  id: string;
  slug: string;
  title: string;
  coupleNames: string;
  /** ISO date string */
  eventDate: string;
  venueName: string;
  coverImageUrl: string | null;
  isPublic: boolean;
  /** how many tables the hall laid out — drives per-table QR codes */
  tableCount: number;
  createdAt: string;
}

export interface Upload {
  id: string;
  eventId: string;
  imageUrl: string;
  thumbUrl: string | null;
  guestName: string | null;
  tableNumber: number | null;
  status: UploadStatus;
  createdAt: string;
  /** intrinsic ratio, used to reserve space in the masonry grid */
  aspectRatio: number;
}

export interface EventStats {
  photos: number;
  guests: number;
  tables: number;
  hidden: number;
}
