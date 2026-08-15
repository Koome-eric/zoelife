import { Suspense } from "react";
import BookingPageClient from "@/components/BookingPageClient";

export const metadata = {
  title: "Book a Service | Zoelife Enterprises",
  description:
    "Book a residential, commercial, move-in/out, post-construction or sanitization service with Zoelife Enterprises in Kiambu, Kenya.",
};

export default function BookingPage() {
  return (
    <Suspense>
      <BookingPageClient />
    </Suspense>
  );
}
