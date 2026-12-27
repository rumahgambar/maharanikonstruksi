"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { COMPANY_INFO } from "@/lib/data";
import type { CompanyInfo } from "@/lib/cms-store";

export function WhatsAppFloat({
  companyInfo = COMPANY_INFO,
}: {
  companyInfo?: CompanyInfo;
}) {
  const pathname = usePathname();
  if (pathname === "/company-profile-pdf" || pathname.startsWith("/admin")) {
    return null;
  }

  const href = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    `Halo Tim ${companyInfo.name}, saya ingin berkonsultasi mengenai kebutuhan proyek konstruksi/tender.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi Cepat via WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-3 shadow-xl shadow-emerald-900/30 transition-all hover:scale-105 font-semibold text-sm"
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className="hidden sm:inline">Konsultasi WA</span>
    </a>
  );
}
