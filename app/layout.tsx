import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as a proxy for Aeonik/Neue Haas Grotesk
import ScrollToTop from "@/components/ui/ScrollToTop";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SETENAY SUN | Multidisciplinary Content Specialist",
  description: "Portfolio of Setenay Sun - Multidisciplinary Content Specialist based in Istanbul.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased bg-deep-black text-pure-white selection:bg-deep-red selection:text-white`}
      >
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
