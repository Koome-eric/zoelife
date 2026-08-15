import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatKES(amount: number | null) {
  if (amount === null) return "Ask for price";
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string, phone?: string) {
  const number = phone ?? process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "254712449067";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function generateBookingReference() {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `ZL-${rand}`;
}
