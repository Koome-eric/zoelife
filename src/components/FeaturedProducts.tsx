import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const rows = await db
    .select({ product: products, categorySlug: categories.slug })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.featured, true));

  return (
    <section className="bg-mist-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
              Bestsellers
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
              Popular products
            </h2>
          </div>
          <Link
            href="/products"
            className="focus-ring group flex items-center gap-1.5 text-sm font-semibold text-pine hover:text-zest"
          >
            View full catalog
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rows.map(({ product, categorySlug }, i) => (
            <ProductCard key={product.id} product={product} categorySlug={categorySlug} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
