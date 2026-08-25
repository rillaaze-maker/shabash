import { Camera, Images, QrCode } from "lucide-react";

import { Container, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    number: "۱",
    icon: QrCode,
    title: "کارت QR روی هر میز",
    body: "کارت‌های آمادهٔ هر میز را چاپ می‌کنید و کنار گل‌ها می‌گذارید. شمارهٔ میز روی کارت ثبت است.",
    tint: "bg-sky-mist",
    ink: "text-sky",
  },
  {
    number: "۲",
    icon: Camera,
    title: "مهمان اسکن می‌کند",
    body: "با دوربین گوشی اسکن می‌کند، عکس‌هایش را انتخاب می‌کند و می‌فرستد. بدون نصب اپ و بدون ثبت‌نام.",
    tint: "bg-blush-mist",
    ink: "text-blush",
  },
  {
    number: "۳",
    icon: Images,
    title: "آلبوم زنده ساخته می‌شود",
    body: "عکس‌ها همان لحظه وارد آلبوم مشترک جشن می‌شوند و همه می‌توانند ببینندشان.",
    tint: "bg-[#f0eaff]",
    ink: "text-lilac",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-28">
      <Container size="lg">
        <Reveal className="text-center">
          <Eyebrow>ساده‌تر از این نمی‌شود</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2rem,5.5vw,3.5rem)]">
            سه قدم تا آلبوم مشترک جشن
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-3 md:gap-6">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.12}>
              <article className="group h-full rounded-card border border-line bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-8">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl ${step.tint}`}
                  >
                    <step.icon className={`h-6 w-6 ${step.ink}`} strokeWidth={2} />
                  </div>
                  <span className="text-5xl font-black text-line transition-colors duration-300 group-hover:text-cream-deep">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-black">{step.title}</h3>
                <p className="mt-3 leading-8 text-ink-soft">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
