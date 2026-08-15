import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import StatsCounter from "@/components/StatsCounter";
import FeaturedProducts from "@/components/FeaturedProducts";
import ServicesOverview from "@/components/ServicesOverview";
import WhyChooseUs from "@/components/WhyChooseUs";
import CtaBand from "@/components/CtaBand";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const cats = await db.query.categories.findMany({
    orderBy: asc(categories.sortOrder),
  });

  return (
    <>
      <Hero />
      <CategoryStrip categories={cats} />
      <StatsCounter />
      <FeaturedProducts />
      <ServicesOverview />
      <WhyChooseUs />
      <CtaBand />
    </>
  );
}
