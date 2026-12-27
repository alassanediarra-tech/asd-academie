import { Toaster } from "sonner";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ContactFlottant from "@/components/ContactFlottant";

// Polices hébergées avec le site : aucune requête vers Google.
const geist = localFont({
  src: "./fonts/Geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const titres = localFont({
  src: "./fonts/BricolageGrotesque.woff2",
  variable: "--font-titres",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://academie.asdlaslitech.com"),
  title: {
    default: "ASD Académie – Compétences numériques et IA à Dakar",
    template: "%s | ASD Académie",
  },
  description:
    "Formations en bureautique, intelligence artificielle, création de site web et réseau informatique, à Dakar et en ligne.",
  openGraph: {
    siteName: "ASD Académie",
    locale: "fr_SN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geist.variable} ${titres.variable} h-full antialiased`}
    >
<body className="min-h-full flex flex-col">
  <Navbar />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
  <ContactFlottant />
  <Toaster
    position="top-right"
    richColors
    closeButton
  />
</body>
    </html>
  );
}
