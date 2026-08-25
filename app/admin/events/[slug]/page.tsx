import type { Metadata } from "next";

import { AdminEventView } from "@/components/admin/AdminEventView";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { DEMO_SLUG } from "@/lib/demo-data";

export function generateStaticParams() {
  return [{ slug: DEMO_SLUG }];
}

export const metadata: Metadata = {
  title: "مدیریت مراسم",
  robots: { index: false, follow: false },
};

export default async function AdminEventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <AdminGuard breadcrumb={{ href: "/admin", label: "همهٔ مراسم‌ها" }}>
      <AdminEventView slug={slug} />
    </AdminGuard>
  );
}
