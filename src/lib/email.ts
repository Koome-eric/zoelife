import { Resend } from "resend";
import type { Booking } from "@/db/schema";

/**
 * Sends a booking confirmation to the customer (if they gave an email) and a
 * notification to the business inbox. Uses Resend (https://resend.com) — add
 * RESEND_API_KEY to .env to activate. Until then this throws quietly and the
 * booking API route treats it as a non-fatal, logged warning: the booking is
 * still saved and the customer still gets a WhatsApp confirmation link.
 *
 * To go live:
 *  1. Create a free Resend account and verify a sending domain (or use their
 *     shared onboarding domain for testing).
 *  2. Set RESEND_API_KEY and NOTIFY_EMAIL in your production environment.
 *  3. Optionally swap the "from" address below for your verified domain.
 */
export async function sendBookingEmails(booking: Booking) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const resend = new Resend(apiKey);
  const notifyEmail = process.env.NOTIFY_EMAIL || "zoelife890@gmail.com";

  const summary = `
    <p><strong>Reference:</strong> ${booking.reference}</p>
    <p><strong>Name:</strong> ${booking.fullName}</p>
    <p><strong>Phone:</strong> ${booking.phone}</p>
    <p><strong>Service:</strong> ${booking.serviceType}</p>
    <p><strong>Property type:</strong> ${booking.propertyType ?? "—"}</p>
    <p><strong>Address:</strong> ${booking.address}</p>
    <p><strong>Preferred date/time:</strong> ${booking.preferredDate} at ${booking.preferredTime}</p>
    <p><strong>Notes:</strong> ${booking.notes ?? "—"}</p>
  `;

  // Notify the business
  await resend.emails.send({
    from: "Zoelife Bookings <bookings@zoelife.co.ke>",
    to: notifyEmail,
    subject: `New booking ${booking.reference} — ${booking.serviceType}`,
    html: `<h2>New service booking</h2>${summary}`,
  });

  // Confirm to the customer, if they left an email
  if (booking.email) {
    await resend.emails.send({
      from: "Zoelife Enterprises <bookings@zoelife.co.ke>",
      to: booking.email,
      subject: `Booking received — ${booking.reference}`,
      html: `
        <h2>Thanks, ${booking.fullName.split(" ")[0]} — we've got your booking.</h2>
        <p>We'll confirm your appointment shortly by phone or WhatsApp.</p>
        ${summary}
        <p style="margin-top:24px;color:#0b3d2e;"><strong>Zoelife Enterprises</strong><br/>Clean Places. Better Lives.</p>
      `,
    });
  }
}
