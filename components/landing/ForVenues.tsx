import { BadgeCheck, Printer, Sparkles, Wallet } from "lucide-react";

import { Container, Eyebrow } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { fa } from "@/lib/format";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "خدمتی که تالار شما را متمایز می‌کند",
    body: "یک سرویس مدرن که در قرارداد تالار جای می‌گیرد و در نگاه اول به چشم عروس و داماد می‌آید.",
  },
  {
    icon: Printer,
    title: "راه‌اندازی فقط با یک چاپ",
    body: "کارت‌های QR هر میز را از پنل می‌گیرید و چاپ می‌کنید. نه سخت‌افزاری لازم است، نه آموزش پرسنل.",
  },
  {
    icon: BadgeCheck,
    title: "کنترل کامل روی آلبوم",
    body: "هر عکس در پنل قابل مشاهده است؛ با یک کلیک می‌توانید عکسی را پنهان یا حذف کنید.",
  },
  {
    icon: Wallet,
    title: "هزینهٔ نگهداری نزدیک به صفر",
    body: "بدون تجهیزات، بدون اپراتور و بدون هزینهٔ اضافه برای هر مراسم.",
  },
];

const STATS = [
  { value: fa(12), label: "میز فعال در یک شب" },
  { value: fa(300), label: "مهمان دعوت‌شده" },
  { value: `${fa(800)}+`, label: "عکس ثبت‌شده تا پایان مراسم" },
];

export function ForVenues() {
  return (
    <section id="venues" className="scroll-mt-24 py-20 sm:py-28">
      <Container size="lg">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>برای تالارها</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2rem,5vw,3.4rem)]">
              یک سرویس تازه برای تالار، بدون دردسر تازه
            </h2>
            <p className="mt-5 text-lg leading-9 text-ink-soft">
              شاباش را یک بار راه می‌اندازید و برای هر مراسم فقط کارت‌های میز را
              چاپ می‌کنید.
            </p>

            <dl className="mt-9 grid grid-cols-3 gap-3 rounded-card border border-line bg-paper p-5 sm:gap-4 sm:p-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt className="text-2xl font-black sm:text-3xl">{stat.value}</dt>
                  <dd className="mt-1.5 text-xs leading-6 text-ink-soft sm:text-[0.8rem]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 0.08}>
                <article className="h-full rounded-card border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
                  <benefit.icon className="h-6 w-6 text-blush" strokeWidth={2} />
                  <h3 className="mt-5 text-lg font-black leading-8">{benefit.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-8 text-ink-soft">
                    {benefit.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
