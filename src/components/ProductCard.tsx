"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ImageOff } from "lucide-react";
import { formatKES, buildWhatsAppLink } from "@/lib/utils";
import type { Product } from "@/db/schema";

const categoryColors: Record<string, { from: string; to: string }> = {
  "toilet-care": { from: "#1c7c74", to: "#3fa34d" },
  "floor-tile": { from: "#3fa34d", to: "#0b3d2e" },
  "disinfectants-sanitizers": { from: "#1c7c74", to: "#0b3d2e" },
  "laundry-care": { from: "#6fc27d", to: "#1c7c74" },
  "hand-home-care": { from: "#f2b705", to: "#3fa34d" },
};

export default function ProductCard({
  product,
  categorySlug,
  index = 0,
}: {
  product: Product;
  categorySlug: string;
  index?: number;
}) {
  const [imgError, setImgError] = useState(false);
  const colors = categoryColors[categorySlug] ?? { from: "#3fa34d", to: "#0b3d2e" };
  const message = `Hi Zoelife Enterprises, I'd like to order: ${product.name} (${product.size ?? ""}).`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-pine/10 bg-paper shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-pine/15"
    >
      <div
        className="relative aspect-square overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${colors.from}22, ${colors.to}33)` }}
      >
        {!imgError && product.imageUrl ? (
          <>
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              onError={() => setImgError(true)}
            />
            {/* subtle color wash so photos share the brand palette */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-0 transition-opacity duration-500 group-hover:opacity-10"
              style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
            />
            {/* diagonal shine sweep on hover */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff size={28} className="text-ink/20" />
          </div>
        )}

        {product.featured && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + (index % 6) * 0.06 }}
            className="absolute left-3 top-3 rounded-full bg-sun px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-pine shadow-sm"
          >
            Popular
          </motion.span>
        )}

        {!product.inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-aqua">
            {product.brand}
          </span>
        )}
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        {product.size && <p className="mt-0.5 text-xs text-ink/50">{product.size}</p>}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-lg font-semibold text-pine">
            {formatKES(product.price)}
          </span>
          <motion.a
            whileTap={{ scale: 0.94 }}
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-2 text-xs font-semibold text-pine transition-colors hover:bg-zest hover:text-white"
          >
            <MessageCircle size={13} /> Order
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
