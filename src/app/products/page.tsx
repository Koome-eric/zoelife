import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import ProductsClient from "@/components/ProductsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Products | Zoelife Enterprises",
  description:
    "Browse Zoelife Enterprises' full catalog of cleaning products — toilet care, floor & tile, disinfectants, laundry and hand care.",
};

export default async function ProductsPage() {
  const cats = await db.query.categories.findMany({
    orderBy: asc(categories.sortOrder),
  });
  const allProducts = await db.query.products.findMany({
    with: { category: true },
    orderBy: asc(products.name),
  });

  return <ProductsClient categories={cats} products={allProducts} />;
}
