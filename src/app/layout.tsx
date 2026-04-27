import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Budaya Nusantara — Mengenal 38 Provinsi Indonesia",
  description:
    "Jelajahi kekayaan budaya Indonesia dari Sabang sampai Merauke: pakaian adat, rumah adat, upacara adat, dan kuliner khas dari 38 provinsi.",
  keywords: [
    "budaya Indonesia",
    "provinsi Indonesia",
    "pakaian adat",
    "rumah adat",
    "upacara adat",
    "kuliner nusantara",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-bg text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
