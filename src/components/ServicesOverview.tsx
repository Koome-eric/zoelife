"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Building2, Boxes, HardHat, ShieldCheck, LucideIcon, ArrowRight } from "lucide-react";
import { services } from "@/lib/content";

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Boxes,
  HardHat,
  ShieldCheck,
};

export default function ServicesOverview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
          Beyond the bottle
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
          Professional cleaning services
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/60">
          The same standards we manufacture to, delivered in person — for
          homes, offices and construction handovers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon] ?? Home;
          return (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group flex flex-col rounded-2xl border border-pine/10 bg-paper p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-zest/40 hover:shadow-lg hover:shadow-zest/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pine text-zest-light transition-colors group-hover:bg-zest group-hover:text-white">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {s.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                {s.description}
              </p>
              <Link
                href={`/booking?service=${s.slug}`}
                className="focus-ring mt-4 flex items-center gap-1.5 text-sm font-semibold text-pine group-hover:text-zest"
              >
                Book this service
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
