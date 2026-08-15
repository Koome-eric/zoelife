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
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 md:px-8 md:py-24">
      <div className="mb-8 text-center sm:mb-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-aqua sm:text-xs">
          Complete cleaning solutions
        </span>
        <h2 className="mt-3 font-display text-2xl font-semibold text-pine sm:text-3xl lg:text-4xl">
          For a cleaner, healthier environment
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon] ?? ShieldCheck;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="focus-ring group flex h-full flex-col items-center gap-3 rounded-[1.3rem] border border-pine/10 bg-paper p-4 text-center shadow-[0_12px_25px_rgba(11,61,46,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-zest/40 hover:shadow-[0_18px_34px_rgba(63,163,77,0.12)] sm:p-5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mist text-pine transition-colors duration-300 group-hover:bg-zest group-hover:text-white sm:h-14 sm:w-14">
                  <Icon size={22} strokeWidth={1.75} className="sm:h-6 sm:w-6" />
                </span>
                <span className="text-xs font-semibold text-ink sm:text-sm">{cat.name}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
