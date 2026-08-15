import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { businessInfo } from "@/lib/content";
import { buildWhatsAppLink } from "@/lib/utils";

export const metadata = {
  title: "Contact Us | Zoelife Enterprises",
  description:
    "Get in touch with Zoelife Enterprises in Kiambu, Kenya — call, WhatsApp or visit us on Kiganjo Road.",
};

const contactCards = [
  {
    icon: Phone,
    label: "Call or WhatsApp",
    value: businessInfo.phone,
    href: `tel:${businessInfo.phoneIntl}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: businessInfo.email,
    href: `mailto:${businessInfo.email}`,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: businessInfo.address,
    href: businessInfo.mapsUrl,
  },
  {
    icon: Clock,
    label: "Hours",
    value: businessInfo.hours,
    href: null,
  },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-12 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">
          Get in touch
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-pine sm:text-4xl">
          We&apos;d love to hear from you
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-ink/60">
          Questions about a product, a service quote, or just want to say
          hello — reach us any way that&apos;s convenient.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          {contactCards.map((c) => {
            const content = (
              <div className="flex items-start gap-4 rounded-2xl border border-pine/10 bg-paper p-5 transition-colors hover:border-zest/30">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-pine">
                  <c.icon size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">
                    {c.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">{c.value}</p>
                </div>
              </div>
            );
            return c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="focus-ring block"
              >
                {content}
              </a>
            ) : (
              <div key={c.label}>{content}</div>
            );
          })}

          <a
            href={buildWhatsAppLink(
              "Hi Zoelife Enterprises, I have a question about your products/services."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle size={17} /> Chat with us on WhatsApp
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-pine/10 shadow-sm">
          <iframe
            title="Zoelife Enterprises location map"
            src="https://www.google.com/maps?q=Kimbo,Kiganjo+Road,+Opposite+GSU+Recce+Camp,+Kiambu&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 420 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
