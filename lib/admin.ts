"use client";

/**
 * Admin session.
 *
 * The password is checked by PHP on the server — it is never shipped to the
 * browser. What we keep here is only the token the server handed back, and
 * every moderation request is re-verified server-side.
 */
const STORAGE_KEY = "shabash_admin_token";

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeToSession(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSessionSnapshot(): string | null {
  return sessionStorage.getItem(STORAGE_KEY);
}

/** Prerendered HTML always shows the gate; the client corrects it on hydration. */
export function getServerSessionSnapshot(): string | null {
  return null;
}

export function saveToken(token: string): void {
  sessionStorage.setItem(STORAGE_KEY, token);
  emit();
}

export function clearToken(): void {
  sessionStorage.removeItem(STORAGE_KEY);
  emit();
}
