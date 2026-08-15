"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { businessInfo } from "@/lib/content";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-pine">
      <div className="pointer-events-none absolute -bottom-20 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-zest/20 blur-3xl" />
      <div className="mx-auto max-w-3xl px-5 py-20 text-center md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Ready for a cleaner space?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-md text-mist/70"
        >
          Book a service in minutes, or call us directly — we&apos;re open every
          day but Sunday.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/booking"
            className="focus-ring group flex items-center gap-2 rounded-full bg-zest px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zest/30 transition-all hover:bg-white hover:text-pine"
          >
            Book a Service
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={`tel:${businessInfo.phoneIntl}`}
            className="focus-ring flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone size={16} /> {businessInfo.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
