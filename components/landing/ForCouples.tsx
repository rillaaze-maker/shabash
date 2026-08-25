"use client";

import { Heart, MessagesSquare, Smartphone } from "lucide-react";

import { FloatingDecor, type DecorItem } from "@/components/decor/FloatingDecor";
import { Polaroid } from "@/components/gallery/Polaroid";
import { Container, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const BENEFITS = [
  {
    icon: Heart,
    title: "عکس‌هایی که هرگز نمی‌دیدید",
    body: "لحظه‌هایی که عکاس رسمی نبود؛ از زاویهٔ نگاه خاله، دوست دوران مدرسه و مهمان میز کناری.",
  },
  {
    icon: MessagesSquare,
    title: "بدون جمع‌کردن عکس از تک‌تک مهمان‌ها",
    body: "دیگر لازم نیست هفته‌ها در گروه‌ها دنبال عکس‌ها بگردید. همه‌چیز از همان شب یک‌جاست.",
  },
  {
    icon: Smartphone,
    title: "برای مهمان‌ها هم واقعاً ساده است",
    body: "یک اسکن، انتخاب عکس، ارسال. بدون نصب اپ، بدون ساختن حساب کاربری.",
  },
];

const DECOR: DecorItem[] = [
  { shape: "burst", top: "10%", start: "4%", size: 26, className: "text-butter", rotate: 12, hideOnMobile: true },
  { shape: "heart", top: "78%", start: "92%", size: 22, className: "text-blush", rotate: -10, hideOnMobile: true },
  { shape: "spark", top: "84%", start: "8%", size: 18, className: "text-sky", hideOnMobile: true },
];

export function ForCouples() {
  return (
    <section id="couples" className="scroll-mt-24 py-8 sm:py-12">
      <Container size="lg">
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-cream-deep px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
          <FloatingDecor items={DECOR} />

          <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow className="bg-paper">برای عروس، داماد و مهمان‌ها</Eyebrow>
                <h2 className="display mt-6 text-[clamp(2rem,5vw,3.4rem)]">
                  همهٔ جشن، از چشم کسانی که دوستشان دارید
                </h2>
              </Reveal>

              <div className="mt-10 flex flex-col gap-7">
                {BENEFITS.map((benefit, i) => (
                  <Reveal key={benefit.title} delay={i * 0.1}>
                    <div className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-paper shadow-soft">
                        <benefit.icon className="h-5 w-5 text-blush" strokeWidth={2} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black">{benefit.title}</h3>
                        <p className="mt-1.5 leading-8 text-ink-soft">{benefit.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.15} className="flex justify-center">
              <div className="relative flex w-full max-w-md items-start justify-center pt-6">
                <Polaroid
                  src="/demo/moment-09.svg"
                  alt="لحظه‌ای از جشن"
                  caption="پریسا"
                  meta="میز ۵"
                  aspectRatio={1.33}
                  tilt={-6}
                  className="w-40 translate-y-6 sm:w-60 lg:w-64"
                />
                <Polaroid
                  src="/demo/moment-03.svg"
                  alt="لحظه‌ای از جشن"
                  caption="خاله زهرا"
                  meta="میز ۱"
                  aspectRatio={1}
                  tilt={7}
                  className="-mr-8 w-32 sm:-mr-10 sm:w-48 lg:w-52"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
