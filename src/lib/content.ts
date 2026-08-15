export const services = [
  {
    slug: "residential-deep-cleaning",
    name: "Residential & Deep Home Cleaning",
    description:
      "Full-home deep cleans that reach the corners a weekly tidy-up never does — kitchens, bathrooms, floors and every surface in between.",
    icon: "Home",
  },
  {
    slug: "commercial-janitorial",
    name: "Commercial & Corporate Janitorial",
    description:
      "Scheduled office and commercial-space cleaning that keeps your workplace presentable for staff, clients and visitors, every day.",
    icon: "Building2",
  },
  {
    slug: "move-in-move-out",
    name: "Move-In / Move-Out Cleaning",
    description:
      "A thorough top-to-bottom clean before you hand over keys or move into a new space, so it's spotless from day one.",
    icon: "Boxes",
  },
  {
    slug: "post-construction",
    name: "Post-Construction Cleanup",
    description:
      "Dust, debris and residue removal after renovation or construction work, leaving the space ready to use.",
    icon: "HardHat",
  },
  {
    slug: "sanitization-disinfection",
    name: "Sanitization & Disinfection",
    description:
      "Targeted disinfection for homes, offices and high-traffic areas using our own hospital-grade formulations.",
    icon: "ShieldCheck",
  },
] as const;

export const businessInfo = {
  name: "Zoelife Enterprises",
  tagline: "Clean Places. Better Lives.",
  phone: "0712 449 067",
  phoneIntl: "+254712449067",
  email: "zoelife890@gmail.com",
  address: "Kimbo, Kiganjo Road, Opposite GSU Recce Camp, Kiambu, Kenya",
  facebook: "https://www.facebook.com/zoelifeenterprisesKenya/",
  hours: "Mon – Sat: Open 24 hours · Sunday: Closed",
  rating: 5.0,
  reviewCount: 3,
  mapsUrl:
    "https://maps.google.com/maps?q=Kimbo,Kiganjo+Road,+Opposite+GSU+Recce+Camp,+Kiambu&ftid=0x182f477860b8ffd7:0xe1e4134deddd71da",
};

// NOTE: no fabricated customer quotes here on purpose — plug real Google
// review text in once the client shares it. Trust section instead leans on
// the verified rating + social links, which we do have.
export const trustSignals = {
  googleRating: 5.0,
  googleReviewCount: 3,
  googleReviewsUrl:
    "https://www.google.com/search?q=Zoelife+Enterprises+Kiambu+reviews",
  facebookFollowers: "20+",
} as const;

export const stats = [
  { label: "Products manufactured", value: 25, suffix: "+" },
  { label: "Cleaning categories", value: 5, suffix: "" },
  { label: "Client rating", value: 5.0, suffix: "★" },
  { label: "Open every week", value: 24, suffix: "/7" },
] as const;
