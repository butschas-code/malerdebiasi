import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Malergeschäft De Biasi | Malerarbeiten Ebikon & Luzern",
    template: "%s | Malergeschäft De Biasi",
  },
  description:
    "Malergeschäft De Biasi – Malerarbeiten innen und aussen in Ebikon und Luzern. Farbe ins Leben seit 1998. Zuverlässig, einwandfrei, termingerecht.",
  keywords: [
    "Maler Ebikon",
    "Malergeschäft Ebikon",
    "Malerarbeiten Luzern",
    "Fassadenrenovation",
    "Innenarbeiten",
    "Schimmelsanierung",
    "Malergeschäft De Biasi",
  ],
  authors: [{ name: "Malergeschäft De Biasi" }],
  openGraph: {
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen flex flex-col overflow-x-hidden`}>
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
