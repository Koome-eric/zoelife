"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Category, Product } from "@/db/schema";

type ProductWithCategory = Product & { category: Category };

export default function ProductsClient({
  categories,
  products,
}: {
  categories: Category[];
  products: ProductWithCategory[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        activeCategory === "all" || p.category.slug === activeCategory;
      const matchesQuery =
        query.trim().length === 0 ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        (p.brand ?? "").toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [products, activeCategory, query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 md:px-8 md:py-20">
      <div className="mb-8 text-center sm:mb-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-aqua sm:text-xs">
          Full catalog
        </span>
        <h1 className="mt-3 font-display text-2xl font-semibold text-pine sm:text-3xl lg:text-4xl">
          Our cleaning products
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink/60 sm:text-base">
          Every product is available for order via WhatsApp — tap &ldquo;Order&rdquo;
          on any item and we&apos;ll confirm price and delivery.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4">
        <div className="relative mx-auto w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or brands..."
            className="focus-ring w-full rounded-full border border-pine/15 bg-paper py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink/40"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={`focus-ring rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeCategory === "all"
                ? "bg-pine text-white"
                : "bg-mist text-ink/60 hover:bg-mist-deep"
            }`}
          >
            All Products
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.slug)}
              className={`focus-ring rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === c.slug
                  ? "bg-pine text-white"
                  : "bg-mist text-ink/60 hover:bg-mist-deep"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mx-auto max-w-sm rounded-2xl border border-dashed border-pine/20 py-16 text-center"
        >
          <p className="font-display text-lg text-ink/60">No products match your search.</p>
          <p className="mt-1 text-sm text-ink/40">Try a different term or category.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} categorySlug={p.category.slug} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
