"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { stats } from "@/lib/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  const isDecimal = value % 1 !== 0;

  return (
    <span ref={ref} className="font-display text-4xl font-semibold text-white sm:text-5xl">
      {isDecimal ? display.toFixed(1) : Math.round(display)}
      <span className="text-zest-light">{suffix}</span>
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-pine-deep">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-16 md:grid-cols-4 md:px-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="text-center"
          >
            <Counter value={s.value} suffix={s.suffix} />
            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-mist/60">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
