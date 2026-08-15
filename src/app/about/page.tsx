import { FlaskConical, Users, Target, MapPin } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { businessInfo } from "@/lib/content";

export const metadata = {
  title: "About Us | Zoelife Enterprises",
  description:
    "Zoelife Enterprises manufactures cleaning products and delivers professional cleaning services in Kiambu, Kenya. Learn about our story and values.",
};

const values = [
  {
    icon: FlaskConical,
    title: "Made, not just resold",
    body: "We formulate and manufacture our own range — Yarash, Yaal, Velvex, SoSoft and more — so quality is something we control end to end.",
  },
  {
    icon: Target,
    title: "Effective over flashy",
    body: "Every product is tested for one thing: does it actually clean. No shortcuts, no filler.",
  },
  {
    icon: Users,
    title: "Built for real Kenyan homes",
    body: "From single-room apartments to full commercial sites, our products and services are priced and packaged for how people actually live and work here.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-pine">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8 md:py-24">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zest-light">
            About Zoelife Enterprises
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            Clean places.{" "}
            <span className="italic text-zest-light">Better lives.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-mist/70">
            We started with a simple belief: a genuinely clean space changes
            how people feel in it. That belief now runs through everything
            we manufacture and every job we take on.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-pine">
              What we do
            </h2>
            <p className="mt-3 leading-relaxed text-ink/65">
              Zoelife Enterprises manufactures a full range of cleaning
              products — toilet care, floor & tile cleaners, disinfectants
              and sanitizers, laundry care, and hand & home care — and backs
              them up with hands-on cleaning services: residential deep
              cleans, commercial janitorial work, move-in/move-out cleans,
              post-construction cleanup and targeted sanitization.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-pine">
              Where we work
            </h2>
            <p className="mt-3 leading-relaxed text-ink/65">
              We&apos;re based on Kiganjo Road in Kiambu, opposite the GSU Recce
              Camp, and serve customers across Kiambu and Nairobi. We&apos;re
              open Monday to Saturday, around the clock, because cleaning
              needs don&apos;t always happen during office hours.
            </p>
            <a
              href={businessInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-zest hover:text-pine"
            >
              <MapPin size={14} /> Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="text-center font-display text-2xl font-semibold text-pine sm:text-3xl">
            What guides our work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-mist p-6">
                <v.icon size={24} className="text-zest" strokeWidth={1.75} />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
