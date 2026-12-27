import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CV MAHARANI — Jasa Konstruksi Sipil, Jalan, Irigasi & Gedung Wonogiri",
    template: "%s | CV MAHARANI",
  },
  description:
    "Jasa konstruksi terpercaya bersertifikat NIB & 6 SBU KBLI resmi (41015, 41016, 41019, 42101, 42102, 42201). Spesialis konstruksi gedung, jalan & jembatan, serta jaringan irigasi dan drainase di Wonogiri dan sekitarnya.",
  icons: {
    icon: [{ url: "/images/logo-maharani.svg", type: "image/svg+xml" }],
    shortcut: "/images/logo-maharani.svg",
    apple: "/images/logo-maharani.svg",
  },
  keywords: [
    "kontraktor sipil indonesia",
    "CV konstruksi",
    "jasa bangun gedung",
    "kontraktor jalan jembatan",
    "company profile konstruksi",
    "tender konstruksi SBU",
    "kalkulator RAB bangunan",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { companyInfo } = getCmsData();

  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <div className="no-print">
          <Navbar companyInfo={companyInfo} />
        </div>
        <main className="flex-1">{children}</main>
        <div className="no-print">
          <Footer companyInfo={companyInfo} />
          <WhatsAppFloat companyInfo={companyInfo} />
        </div>
      </body>
    </html>
  );
}
