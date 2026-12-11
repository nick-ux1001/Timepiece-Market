import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { MarketProvider } from "@/context/MarketContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Timepiece Market · The Collector's Marketplace",
  description: "Clear listings. Real conversations. Buy, sell, and request timepieces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#F8F7F4] text-[#1C1B1A] font-sans antialiased selection:bg-[#7A2E3A] selection:text-white">
        <MarketProvider>{children}</MarketProvider>
      </body>
    </html>
  );
}