import "dotenv/config";
import { db } from "./index";
import { categories, products } from "./schema";

async function seed() {
  console.log("Seeding categories...");

  const categoryData = [
    {
      slug: "toilet-care",
      name: "Toilet Care",
      icon: "ShowerHead",
      description: "Antibacterial and heavy-duty toilet bowl cleaners.",
      sortOrder: 1,
    },
    {
      slug: "floor-tile",
      name: "Floor & Tile Cleaners",
      icon: "Grid3x3",
      description: "Concentrated polish and cleaners for every floor type.",
      sortOrder: 2,
    },
    {
      slug: "disinfectants-sanitizers",
      name: "Disinfectants & Sanitizers",
      icon: "ShieldCheck",
      description: "Kills 99.9% of viruses and germs, for home and office.",
      sortOrder: 3,
    },
    {
      slug: "laundry-care",
      name: "Laundry Care",
      icon: "Shirt",
      description: "Detergents and fabric care for a fresher wash.",
      sortOrder: 4,
    },
    {
      slug: "hand-home-care",
      name: "Hand Care & Home Care",
      icon: "Droplets",
      description: "Hand washes and general-purpose home cleaners.",
      sortOrder: 5,
    },
  ];

  const inserted = await db
    .insert(categories)
    .values(categoryData)
    .onConflictDoNothing()
    .returning();

  const cats = inserted.length
    ? inserted
    : await db.query.categories.findMany();

  const byslug = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  console.log("Seeding products...");

  const productData = [
    {
      slug: "yarash-hcl-hydrochloric-acid",
      name: "Yarash HCL Toilet Cleaner",
      brand: "Yarash",
      size: "500ml",
      categoryId: byslug["toilet-care"],
      description:
        "Heavy-duty hydrochloric acid toilet cleaner that cuts through limescale, stains and tough grime for a deep clean shine.",
      price: 250,
      imageUrl:
        "https://images.unsplash.com/photo-1576503276236-71dd8ad5b0b9?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      slug: "yaal-extra-clean-toilet",
      name: "Yaal Extra Clean Toilet Cleaner",
      brand: "Yaal",
      size: "750ml",
      categoryId: byslug["toilet-care"],
      description:
        "Extra-strength toilet bowl cleaner that disinfects and deodorizes, leaving bathrooms fresh for longer.",
      price: 300,
      imageUrl:
        "https://images.unsplash.com/photo-1550963295-019d8a8a61c5?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "yarash-floor-polish-extra-clean",
      name: "Yarash Floor Polish Extra Clean",
      brand: "Yarash",
      size: "1 Litre",
      categoryId: byslug["floor-tile"],
      description:
        "Extra-clean floor polish that lifts dirt and restores shine on tiled and hard floor surfaces.",
      price: 350,
      imageUrl:
        "https://images.unsplash.com/photo-1749214317455-efbdd57df844?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      slug: "nipto-extra-cleaner",
      name: "Nipto Extra Cleaner",
      brand: "Nipto",
      size: "1 Litre",
      categoryId: byslug["floor-tile"],
      description:
        "Concentrated multi-surface floor and tile cleaner for a streak-free, hygienic finish.",
      price: 320,
      imageUrl:
        "https://images.unsplash.com/photo-1642505172169-b2041b39a57e?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "velvex-multipurpose-disinfectant",
      name: "Velvex Multipurpose Disinfectant",
      brand: "Velvex",
      size: "330ml",
      categoryId: byslug["disinfectants-sanitizers"],
      description:
        "With alcohol, kills 99.9% of viruses and germs. Ideal for surfaces, floors and high-touch areas.",
      price: 280,
      imageUrl:
        "https://images.unsplash.com/photo-1624377638671-904e9428f79c?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      slug: "velvex-windows-glass-cleaner",
      name: "Velvex Windows & Glass Cleaner",
      brand: "Velvex",
      size: "500ml",
      categoryId: byslug["disinfectants-sanitizers"],
      description:
        "Streak-free glass and window cleaner that cuts through grime and leaves a crystal-clear finish.",
      price: 260,
      imageUrl:
        "https://images.unsplash.com/photo-1576503276236-71dd8ad5b0b9?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "sosoft-luxury-lavender",
      name: "SoSoft Luxury Fabric Softener",
      brand: "SoSoft",
      size: "700ml",
      categoryId: byslug["laundry-care"],
      description:
        "Luxury fabric softener with a long-lasting lavender scent, leaving clothes soft and fresh.",
      price: 380,
      imageUrl:
        "https://images.unsplash.com/photo-1642505172169-b2041b39a57e?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      slug: "persil-rose-detergent-powder",
      name: "Persil Rose Detergent Powder",
      brand: "Persil",
      size: "1kg",
      categoryId: byslug["laundry-care"],
      description:
        "Trusted washing powder with a fresh rose scent, formulated to lift tough stains in every wash.",
      price: 320,
      imageUrl:
        "https://images.unsplash.com/photo-1749214317455-efbdd57df844?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "pride-dishwashing-liquid",
      name: "Pride Dishwashing Liquid",
      brand: "Pride",
      size: "500ml",
      categoryId: byslug["hand-home-care"],
      description:
        "Cuts through grease fast, leaving dishes sparkling clean without drying out your hands.",
      price: 200,
      imageUrl:
        "https://images.unsplash.com/photo-1624377638671-904e9428f79c?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "pride-multipurpose-liquid-detergent",
      name: "Pride Multipurpose Liquid Detergent",
      brand: "Pride",
      size: "1 Litre",
      categoryId: byslug["hand-home-care"],
      description:
        "All-purpose liquid detergent for floors, surfaces and general household cleaning.",
      price: 340,
      imageUrl:
        "https://images.unsplash.com/photo-1550963295-019d8a8a61c5?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
    {
      slug: "rosy-antibacterial-hand-wash",
      name: "Rosy Antibacterial Hand Wash",
      brand: "Rosy",
      size: "500ml",
      categoryId: byslug["hand-home-care"],
      description:
        "Gentle antibacterial hand wash with a berry scent that cleans without stripping the skin.",
      price: 300,
      imageUrl:
        "https://images.unsplash.com/photo-1642505172169-b2041b39a57e?q=80&w=1200&auto=format&fit=crop",
      featured: true,
    },
    {
      slug: "peptang-white-vinegar",
      name: "Peptang White Vinegar",
      brand: "Peptang",
      size: "500ml",
      categoryId: byslug["hand-home-care"],
      description:
        "Multi-use white vinegar for natural cleaning, descaling and deodorizing around the home.",
      price: 150,
      imageUrl:
        "https://images.unsplash.com/photo-1583907659441-addbe699e921?q=80&w=1200&auto=format&fit=crop",
      featured: false,
    },
  ];

  await db.insert(products).values(productData).onConflictDoNothing();

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
