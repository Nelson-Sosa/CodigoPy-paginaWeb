import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import WhatsAppButton from "@/src/components/WhatsAppButton";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodigoPy | Agencia de Desarrollo de Software",
  description:
    "Transformamos tus ideas en soluciones digitales. Desarrollo web, e-commerce y sistemas a medida con tecnología moderna.",
  keywords: [
    "desarrollo web",
    "e-commerce",
    "páginas web",
    "sistemas de gestión",
    "Paraguay",
    "MERN",
    "software",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={outfit.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
