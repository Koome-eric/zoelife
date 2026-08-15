"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShowerHead, Grid3x3, ShieldCheck, Shirt, Droplets, LucideIcon } from "lucide-react";
import type { Category } from "@/db/schema";

const iconMap: Record<string, LucideIcon> = {
  ShowerHead,
  Grid3x3,
  ShieldCheck,
  Shirt,
  Droplets,
};

export default function CategoryStrip({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
          Complete cleaning solutions
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
          For a cleaner, healthier environment
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon] ?? ShieldCheck;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="focus-ring group flex h-full flex-col items-center gap-3 rounded-2xl border border-pine/10 bg-paper p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-zest/40 hover:shadow-lg hover:shadow-zest/10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mist text-pine transition-colors group-hover:bg-zest group-hover:text-white">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold text-ink">{cat.name}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
