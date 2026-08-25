import type { Metadata } from "next";

import { GalleryView } from "@/components/gallery/GalleryView";
import { DEMO_EVENT, DEMO_SLUG } from "@/lib/demo-data";

export function generateStaticParams() {
  return [{ slug: DEMO_SLUG }];
}

export const metadata: Metadata = {
  title: `آلبوم ${DEMO_EVENT.coupleNames}`,
  description: `عکس‌های مهمان‌ها از ${DEMO_EVENT.title}`,
};

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <GalleryView slug={slug} />;
}
