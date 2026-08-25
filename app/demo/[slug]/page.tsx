import type { Metadata } from "next";
import { Suspense } from "react";

import { GuestView } from "@/components/guest/GuestView";
import { PageLoading } from "@/components/ui/States";
import { DEMO_EVENT, DEMO_SLUG } from "@/lib/demo-data";

/** The static export builds a page per event slug. */
export function generateStaticParams() {
  return [{ slug: DEMO_SLUG }];
}

export const metadata: Metadata = {
  title: DEMO_EVENT.title,
  description: `عکس‌هایتان از ${DEMO_EVENT.coupleNames} را در آلبوم مشترک جشن بگذارید.`,
};

export default async function GuestUploadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // useSearchParams (the ?t= table number) needs a Suspense boundary to prerender.
  return (
    <Suspense fallback={<PageLoading />}>
      <GuestView slug={slug} />
    </Suspense>
  );
}
