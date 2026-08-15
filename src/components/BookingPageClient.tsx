"use client";

import { useSearchParams } from "next/navigation";
import BookingForm from "./BookingForm";

export default function BookingPageClient() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? undefined;

  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
        <div className="mb-10 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
            Book a service
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
            Let&apos;s get it clean
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-ink/60">
            Three quick steps. We&apos;ll confirm your appointment by phone or
            WhatsApp shortly after you submit.
          </p>
        </div>
        <BookingForm defaultService={service} />
      </div>
    </section>
  );
}
