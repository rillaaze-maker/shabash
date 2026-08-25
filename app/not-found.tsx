import Link from "next/link";

import { Burst } from "@/components/decor/Shapes";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/site/Logo";
import { DEMO_SLUG } from "@/lib/demo-data";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <Logo />

      <div className="relative mt-12">
        <Burst
          className="absolute -top-6 -right-8 h-8 w-8 text-sky"
          aria-hidden
        />
        <Burst
          className="absolute -bottom-4 -left-8 h-6 w-6 text-butter"
          aria-hidden
        />
        <p className="display text-[clamp(4rem,18vw,9rem)] text-ink">۴۰۴</p>
      </div>

      <h1 className="mt-4 text-2xl font-black sm:text-3xl">
        این صفحه پیدا نشد
      </h1>
      <p className="mt-4 max-w-sm leading-8 text-ink-soft">
        شاید لینک اشتباه باشد یا این مراسم دیگر در دسترس نباشد. کد QR روی میزتان
        را دوباره اسکن کنید.
      </p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={`/demo/${DEMO_SLUG}`} size="lg">
          رفتن به دموی نمونه
        </ButtonLink>
        <ButtonLink href="/" variant="secondary" size="lg">
          صفحهٔ اصلی
        </ButtonLink>
      </div>

      <Link
        href="/admin"
        className="mt-8 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
      >
        ورود به پنل تالار
      </Link>
    </div>
  );
}
