"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { trustSignals } from "@/lib/content";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const x = useMotionValue(38); // percentage, 0-100. Start showing a slice of "clean"

  const clipPath = useTransform(x, (v) => `inset(0 0 0 ${v}%)`);
  const handleLeft = useTransform(x, (v) => `${v}%`);

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    x.set(Math.min(100, Math.max(0, pct)));
    setHasInteracted(true);
  }

  return (
    <section className="relative overflow-hidden bg-pine">
      {/* ambient background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-zest/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-aqua/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-5 md:px-8 md:pt-20 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 flex w-fit max-w-full items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-medium text-mist backdrop-blur-sm sm:px-4 sm:text-xs md:mx-0"
        >
          <Star size={13} className="fill-sun text-sun" />
          <span className="font-mono">
            {trustSignals.googleRating.toFixed(1)} rating · {trustSignals.googleReviewCount} Google reviews
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12">
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[2.5rem] leading-[0.95] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
            >
              Clean places. <span className="italic text-zest-light">Better lives.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-mist/75 sm:text-base md:mx-0"
            >
              Zoelife Enterprises manufactures premium cleaning products and
              delivers professional cleaning services across Kiambu &
              Nairobi — from toilet care to full post-construction cleanups.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-center md:justify-start"
            >
              <Link
                href="/booking"
                className="focus-ring group flex items-center justify-center gap-2 rounded-full bg-zest px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zest/20 transition-all hover:bg-white hover:text-pine sm:px-6"
              >
                Book a Cleaning Service
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="focus-ring flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:px-6"
              >
                Shop Products
              </Link>
            </motion.div>
          </div>

          {/* Signature interaction: drag to reveal the clean */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[520px] md:max-w-none"
          >
            <div
              ref={containerRef}
              className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[1.5rem] shadow-[0_25px_80px_rgba(0,0,0,0.32)]"
              onPointerDown={(e) => {
                setDragging(true);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => dragging && updateFromClientX(e.clientX)}
              onPointerUp={() => setDragging(false)}
              onPointerLeave={() => setDragging(false)}
            >
              {/* "Dirty" base layer */}
              <div className="grime-texture absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#3a3226] p-4 text-center sm:p-8">
                <span className="font-display text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-sm">
                  Before
                </span>
                <p className="font-display text-lg text-white/50 sm:text-2xl">
                  Grime. Grease. Germs.
                </p>
              </div>

              {/* "Clean" revealed layer, clipped by drag position */}
              <motion.div
                style={{ clipPath }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zest via-zest to-aqua p-4 text-center sm:p-8"
              >
                <span className="font-display text-[10px] uppercase tracking-[0.2em] text-white/70 sm:text-sm">
                  After Zoelife
                </span>
                <p className="font-display text-lg text-white sm:text-2xl">
                  Spotless. Fresh. Trusted.
                </p>
                <Sparkles className="text-sun" size={22} />
              </motion.div>

              {/* Drag handle */}
              <motion.div
                style={{ left: handleLeft }}
                className="absolute top-0 bottom-0 z-10 flex w-0 -translate-x-1/2 items-center justify-center"
              >
                <div className="absolute h-full w-[3px] bg-white/90" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg">
                  <div className="flex gap-0.5">
                    <div className="h-4 w-[3px] rounded-full bg-pine/60" />
                    <div className="h-4 w-[3px] rounded-full bg-pine/60" />
                  </div>
                </div>
              </motion.div>

              {!hasInteracted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.2 }}
                  className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                >
                  Drag to clean →
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
