import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { bookings } from "@/db/schema";
import { generateBookingReference, buildWhatsAppLink } from "@/lib/utils";
import { sendBookingEmails } from "@/lib/email";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email().optional().or(z.literal("")),
  serviceType: z.string().min(1, "Select a service"),
  propertyType: z.string().optional(),
  address: z.string().min(4, "Enter the location/address"),
  preferredDate: z.string().min(1, "Select a date"),
  preferredTime: z.string().min(1, "Select a time"),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const reference = generateBookingReference();

    const [booking] = await db
      .insert(bookings)
      .values({
        reference,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || null,
        serviceType: data.serviceType,
        propertyType: data.propertyType || null,
        address: data.address,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        notes: data.notes || null,
      })
      .returning();

    // Best-effort email confirmation — booking still succeeds if this fails
    // (e.g. SMTP/Resend credentials not yet configured by the client).
    let emailSent = false;
    try {
      await sendBookingEmails(booking);
      emailSent = true;
    } catch (err) {
      console.warn("Booking email failed to send:", err);
    }

    const whatsappMessage = `Hi Zoelife Enterprises, I've just booked a service.\nReference: ${reference}\nService: ${data.serviceType}\nDate: ${data.preferredDate} at ${data.preferredTime}\nName: ${data.fullName}\nAddress: ${data.address}`;
    const whatsappLink = buildWhatsAppLink(whatsappMessage);

    return NextResponse.json({
      booking,
      emailSent,
      whatsappLink,
    });
  } catch (err) {
    console.error("Booking creation failed:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
