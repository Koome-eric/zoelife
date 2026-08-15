"use client";

import { motion } from "framer-motion";
import { FlaskConical, Truck, Award, Clock3 } from "lucide-react";

const points = [
  {
    icon: FlaskConical,
    title: "We manufacture what we sell",
    body: "Our products are formulated and produced in-house, so we control quality and consistency from mix to bottle.",
  },
  {
    icon: Award,
    title: "Quality you can trust",
    body: "5.0-rated locally, built on getting the small details of a clean space right, every time.",
  },
  {
    icon: Clock3,
    title: "Open when you need us",
    body: "Monday to Saturday, around the clock — cleaning emergencies don't wait for office hours.",
  },
  {
    icon: Truck,
    title: "Local, Kiambu-based",
    body: "Based on Kiganjo Road, opposite GSU Recce Camp — fast turnaround across Kiambu and Nairobi.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
              Why Zoelife
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-pine sm:text-4xl">
              Built on getting the details right
            </h2>
            <p className="mt-4 text-ink/60 leading-relaxed">
              From the formula in the bottle to the last wipe-down on site,
              Zoelife Enterprises holds every product and every job to the
              same standard: genuinely clean, not just tidy-looking.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl bg-mist p-5"
              >
                <p.icon size={22} className="text-zest" strokeWidth={1.75} />
                <h3 className="mt-3 font-display text-base font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
