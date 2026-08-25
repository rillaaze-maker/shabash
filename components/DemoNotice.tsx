import { Info } from "lucide-react";

import { DEMO_MODE } from "@/lib/mode";

/**
 * Only rendered on the backend-less build. A wedding hall clicking a shared
 * link must not come away thinking photos were saved somewhere.
 */
export function DemoNotice() {
  if (!DEMO_MODE) return null;

  return (
    <div className="border-b border-line bg-cream-deep">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-2 text-center text-xs leading-6 text-ink-soft">
        <Info className="h-3.5 w-3.5 shrink-0" />
        نسخهٔ نمایشی — عکس‌هایی که می‌فرستید فقط در همین مرورگر می‌مانند و جایی
        ذخیره نمی‌شوند.
      </p>
    </div>
  );
}
