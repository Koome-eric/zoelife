import Link from "next/link";
import { Home, Building2, Boxes, HardHat, ShieldCheck, LucideIcon, ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Services | Zoelife Enterprises",
  description:
    "Professional cleaning services in Kiambu & Nairobi: residential, commercial, move-in/move-out, post-construction cleanup, and sanitization.",
};

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Boxes,
  HardHat,
  ShieldCheck,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-pine">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8 md:py-24">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zest-light">
            Professional cleaning services
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            Hands-on cleaning, done right
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-mist/70">
            Whichever space needs attention — home, office or a freshly
            built site — we bring our own products and a trained team to
            get it genuinely clean.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col divide-y divide-pine/10">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Home;
            return (
              <div
                key={s.slug}
                className="flex flex-col items-start gap-5 py-8 sm:flex-row sm:items-center"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mist text-pine">
                  <Icon size={26} strokeWidth={1.75} />
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-xl font-semibold text-ink">
                    {s.name}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/60">
                    {s.description}
                  </p>
                </div>
                <Link
                  href={`/booking?service=${s.slug}`}
                  className="focus-ring group flex shrink-0 items-center gap-1.5 rounded-full bg-mist px-5 py-2.5 text-sm font-semibold text-pine transition-colors hover:bg-zest hover:text-white"
                >
                  Book
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
