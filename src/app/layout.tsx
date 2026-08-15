import type { Metadata } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/900.css";
import "@fontsource/fraunces/600-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export const metadata: Metadata = {
  title: "Zoelife Enterprises | Clean Places. Better Lives.",
  description:
    "Zoelife Enterprises manufactures premium cleaning products and provides professional cleaning services in Kiambu, Kenya. Toilet care, floor & tile, disinfectants, laundry and hand care — plus residential, commercial and post-construction cleaning.",
  keywords: [
    "cleaning products Kiambu",
    "cleaning services Kenya",
    "Zoelife Enterprises",
    "disinfectants Kenya",
    "office cleaning Kiambu",
  ],
  openGraph: {
    title: "Zoelife Enterprises | Clean Places. Better Lives.",
    description:
      "Premium cleaning products and professional cleaning services based in Kiambu, Kenya.",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-mist text-ink">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
