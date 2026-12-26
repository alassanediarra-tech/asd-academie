import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ASD Académie – Compétences numériques et IA à Dakar",
    template: "%s | ASD Académie",
  },
  description:
    "Formations en bureautique, intelligence artificielle, création de site web et réseau informatique, à Dakar et en ligne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
<body className="min-h-full flex flex-col">
  <Navbar />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
  <Toaster
    position="top-right"
    richColors
    closeButton
  />
</body>
    </html>
  );
}
