"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { AdminShell } from "@/components/admin/AdminShell";
import { PasswordGate } from "@/components/admin/PasswordGate";
import {
  clearToken,
  getServerSessionSnapshot,
  getSessionSnapshot,
  subscribeToSession,
} from "@/lib/admin";

const AdminTokenContext = createContext<string | null>(null);

/** Admin session token. Only valid inside AdminGuard. */
export function useAdminToken(): string {
  const token = useContext(AdminTokenContext);
  if (!token) {
    throw new Error("useAdminToken must be used inside AdminGuard");
  }
  return token;
}

export function AdminGuard({
  children,
  breadcrumb,
}: {
  children: ReactNode;
  breadcrumb?: { href: string; label: string };
}) {
  const token = useSyncExternalStore(
    subscribeToSession,
    getSessionSnapshot,
    getServerSessionSnapshot,
  );

  if (!token) return <PasswordGate />;

  return (
    <AdminTokenContext.Provider value={token}>
      <AdminShell breadcrumb={breadcrumb} onSignOut={clearToken}>
        {children}
      </AdminShell>
    </AdminTokenContext.Provider>
  );
}
