"use client";

/**
 * Talks to the PHP backend that ships in /api.
 *
 * Paths are relative to the site root plus the base path, so the same build
 * works at a domain root or in a subfolder.
 */
import { BASE_PATH } from "./paths";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "api";

export function apiUrl(file: string, query: Record<string, string> = {}): string {
  const search = new URLSearchParams(query).toString();
  const path = `${BASE_PATH}/${API_BASE}/${file}`;
  return search ? `${path}?${search}` : path;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function parse<T>(response: Response): Promise<T> {
  const text = await response.text();

  let payload: unknown = null;
  try {
    payload = JSON.parse(text);
  } catch {
    // A shared host that hasn't run the PHP returns HTML — surface it plainly
    // rather than as a confusing JSON parse error.
    throw new ApiError("پاسخ سرور معتبر نبود.", response.status);
  }

  if (!response.ok) {
    const message =
      (payload as { error?: string } | null)?.error ?? "درخواست ناموفق بود.";
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export async function apiGet<T>(
  file: string,
  query: Record<string, string> = {},
): Promise<T> {
  const response = await fetch(apiUrl(file, query), { cache: "no-store" });
  return parse<T>(response);
}

export async function apiPost<T>(file: string, body: unknown): Promise<T> {
  const response = await fetch(apiUrl(file), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return parse<T>(response);
}

/**
 * Multipart upload over XHR — the only way to report real progress, which is
 * the difference between a guest waiting calmly and closing the tab.
 */
export function apiUpload<T>(
  file: string,
  form: FormData,
  onProgress?: (percent: number) => void,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", apiUrl(file));

    xhr.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    });

    xhr.addEventListener("load", () => {
      let payload: unknown = null;
      try {
        payload = JSON.parse(xhr.responseText);
      } catch {
        reject(new ApiError("پاسخ سرور معتبر نبود.", xhr.status));
        return;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(100);
        resolve(payload as T);
        return;
      }

      reject(
        new ApiError(
          (payload as { error?: string } | null)?.error ?? "ارسال عکس ناموفق بود.",
          xhr.status,
        ),
      );
    });

    xhr.addEventListener("error", () =>
      reject(new ApiError("ارتباط با سرور قطع شد. دوباره تلاش کنید.", 0)),
    );

    xhr.send(form);
  });
}
