"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";
import type { CompanyInfo } from "@/lib/cms-store";

export function Footer({
  companyInfo = COMPANY_INFO,
}: {
  companyInfo?: CompanyInfo;
}) {
  const pathname = usePathname();
  if (pathname === "/company-profile-pdf") return null;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo-maharani.svg"
              alt="Logo CV MAHARANI"
              className="h-11 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col justify-center leading-none">
              <p className="font-display font-extrabold text-white text-base tracking-tight">
                CV <span className="text-amber-400">MAHARANI</span>
              </p>
              <p className="text-[10px] tracking-[0.14em] uppercase text-slate-400 mt-1">
                Sejak {companyInfo.foundedYear}
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Mitra jasa konstruksi sipil gedung, jalan &amp; jembatan, serta
            jaringan irigasi dan drainase dengan komitmen mutu SNI dan
            keselamatan kerja (K3).
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-amber-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            NIB: {companyInfo.nib} · PKP Aktif
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
            Navigasi Utama
          </h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { href: "/profil", label: "Profil & Tenaga Ahli" },
              { href: "/layanan", label: "Layanan Teknik Sipil" },
              { href: "/proyek", label: "Portofolio Proyek" },
              { href: "/kalkulator", label: "Kalkulator RAB Kasar" },
              { href: "/tender", label: "Portal Tender & Unduh PDF" },
              { href: "/artikel", label: "Artikel Edukasi Konstruksi" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-400 hover:text-amber-400 transition-colors inline-flex items-center gap-1 group"
                >
                  {item.label}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
            Klasifikasi SBU (KBLI)
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>42102 — Jembatan, Fly Over &amp; Underpass</li>
            <li>41015 — Konstruksi Gedung Kesehatan</li>
            <li>41016 — Konstruksi Gedung Pendidikan</li>
            <li>41019 — Konstruksi Gedung Lainnya</li>
            <li>42101 — Konstruksi Bangunan Sipil Jalan</li>
            <li>42201 — Jaringan Irigasi &amp; Drainase</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
            Kantor Pusat &amp; Tender
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span>{companyInfo.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{companyInfo.whatsappDisplay}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div className="space-y-1">
                {(companyInfo.emails && companyInfo.emails.length > 0
                  ? companyInfo.emails
                  : [companyInfo.email]
                ).map((em) => (
                  <a
                    key={em}
                    href={`mailto:${em}`}
                    className="block hover:text-amber-400 transition-colors break-all"
                  >
                    {em}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{companyInfo.workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/company-profile-pdf" className="hover:text-amber-400">
              Pratinjau Company Profile PDF
            </Link>
            <Link href="/admin" className="hover:text-amber-400">
              Panel Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
