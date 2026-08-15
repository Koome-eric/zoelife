# Zoelife Enterprises — Web Application

A premium, animated marketing site + booking platform for Zoelife
Enterprises: product catalog (manufactured cleaning products) and a
service-booking flow for their cleaning services.

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer
Motion, Drizzle ORM + PostgreSQL, React Hook Form + Zod, Resend (email).

---

## 1. What's included

- **Home** — animated hero with a signature "drag to clean" interaction,
  category strip, live stats, featured products (pulled from the database),
  services overview, trust section, CTA.
- **Products** (`/products`) — full catalog with search + category filter,
  pulled live from Postgres. Each card has an "Order via WhatsApp" button
  that opens a pre-filled WhatsApp message to the business number.
- **Services** (`/services`) — the 5 services from the brief, each linking
  into the booking flow pre-selected.
- **Booking** (`/booking`) — a 3-step animated form (service → date/time →
  contact details) with a custom calendar and time-slot picker. On submit
  it writes to Postgres, attempts an email confirmation, and shows the
  customer a reference number plus a one-tap WhatsApp confirmation link.
- **About** / **Contact** — company story, values, embedded Google Map,
  contact methods.

## 2. Local setup

```bash
npm install
```

Create a Postgres database and set `DATABASE_URL` in `.env` (see
`.env` for the format already used in development).

Push the schema and seed the real product catalog:

```bash
npm run db:push      # creates tables from src/db/schema.ts
npm run db:seed      # inserts the 5 categories + 12 products from the poster
```

Run the dev server:

```bash
npm run dev
```

## 3. Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `RESEND_API_KEY` | Enables booking confirmation emails (see §4). Leave blank to skip email — bookings still save and the customer still gets a WhatsApp link. |
| `NOTIFY_EMAIL` | Inbox that gets notified of new bookings |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number (digits, with country code, no +) used for all "Order"/"Book" WhatsApp links |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Display phone number in the UI |

## 4. Turning on real booking emails

Booking emails use [Resend](https://resend.com) (`src/lib/email.ts`). To
activate:

1. Create a Resend account and verify a sending domain (or use their
   shared test domain while developing).
2. Set `RESEND_API_KEY` and `NOTIFY_EMAIL` in your production environment.
3. Update the `from` address in `src/lib/email.ts` to your verified domain.

Until this is configured, bookings still work end-to-end — they're saved
to the database and the customer is shown a WhatsApp link to confirm
directly, so nothing is lost.

## 5. WhatsApp

There's no paid WhatsApp Business API integration — that requires a
Meta Business/Twilio setup with ongoing cost. Instead, every "Order" and
post-booking confirmation button opens `wa.me` with a pre-filled message
to the business number, which is a good, zero-cost middle ground for a
business this size. If Zoelife later wants fully automated WhatsApp
messages (e.g. instant booking confirmations sent from the server), that's
a natural phase-2 upgrade once they have a WhatsApp Business API account.

## 6. Product photography

Product cards currently use a simple procedural bottle illustration
(color-coded per category) as a placeholder — there was no individual
product photography available, only the combined poster image. Swap real
photos in by:

1. Adding images to `public/images/products/`
2. The `imageUrl` field already exists on each product in the database
   (see `src/db/seed.ts`) — update `ProductCard.tsx` to render
   `product.imageUrl` via `next/image` once photos are ready.

## 7. Testimonials

The homepage intentionally does not show fabricated customer quotes.
Once Zoelife has written permission to reuse specific Google review text,
add a `Testimonials` component and drop the real quotes into
`src/lib/content.ts`.

## 8. Deployment

Any Node host that supports Next.js works (Vercel, Railway, Render,
a VPS). You'll need a managed Postgres instance (Neon, Supabase, Railway,
RDS, etc.) — point `DATABASE_URL` at it and run `npm run db:push` once
against production before first deploy.

```bash
npm run build
npm run start
```
