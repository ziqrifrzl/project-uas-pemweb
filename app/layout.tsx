import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sirkula — Panduan Pilah Sampah",
    template: "%s | Sirkula",
  },
  description:
    "Sirkula membantu masyarakat memilah sampah rumah tangga dengan benar dan menemukan TPS atau bank sampah terdekat.",
};

export const viewport: Viewport = {
  themeColor: "#1f3d2b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="min-h-dvh bg-cream font-sans text-forest antialiased">
        <a href="#konten" className="skip-link">
          Lewati ke konten utama
        </a>
        <AuthProvider>
          <div className="relative flex min-h-dvh flex-col">
            <Navbar />
            <main id="konten" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
