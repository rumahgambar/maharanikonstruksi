import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  Eye,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PdfLeadGate } from "@/components/PdfLeadGate";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portal Tender & Unduh Company Profile PDF",
  description:
    "Unduh dokumen Company Profile resmi siap cetak A4 untuk keperluan tender pemerintah, registrasi vendor list, dan penunjukan langsung.",
};

const PDF_CONTENTS = [
  "Halaman sampul resmi dilengkapi QR Code website maharanikonstruksi.web.id",
  "Ringkasan eksekutif, sejarah perusahaan (sejak 2015), visi & misi",
  "Data legalitas lengkap: NIB, NPWP, dan 6 klasifikasi SBU KBLI aktif",
  "Struktur organisasi & tenaga ahli tetap bersertifikat (termasuk K3)",
  "Daftar 6 layanan konstruksi resmi sesuai kode KBLI & alur kerja proyek",
  "Rekapitulasi pengalaman kontrak proyek resmi Kab. Wonogiri",
  "Daftar peralatan kerja, testimoni mitra, serta kontak resmi CV MAHARANI",
];

export default function TenderPage() {
  const { companyInfo: COMPANY_INFO, certifications: CERTIFICATIONS } = getCmsData();
  const displayDomain = COMPANY_INFO.website
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  const pdfContents = PDF_CONTENTS.map((item) =>
    item.replace("maharanikonstruksi.web.id", displayDomain)
  );
  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Portal Pengadaan & Tender"
        title="Dokumen Company Profile Siap Kirim Tender"
        description="Seluruh kelengkapan administrasi prakualifikasi LPSE, BUMN, dan perusahaan swasta tersedia dalam satu dokumen PDF berformat A4 yang bisa langsung diunduh tanpa login."
        breadcrumb="Tender & PDF"
        stats={[
          { value: "12 Hal", label: "Format A4 Lengkap" },
          { value: "PDF", label: "Unduh Gratis" },
          { value: "6 SBU", label: "KBLI Resmi" },
          { value: "2026", label: "Edisi Terbaru" },
        ]}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start blueprint-grid">
        {/* Left info */}
        <div className="lg:col-span-7 space-y-6">
          {/* Visual Cover Mini Preview */}
          <div className="bg-navy-950 rounded-2xl p-6 sm:p-7 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center gap-6">
            <Link
              href="/company-profile-pdf"
              title="Klik untuk pratinjau Company Profile PDF"
              className="group w-36 shrink-0 aspect-[210/297] rounded-lg overflow-hidden bg-navy-900 border-2 border-amber-400/70 hover:border-amber-300 shadow-2xl relative flex flex-col justify-between p-3 transition-transform hover:scale-[1.03] cursor-pointer"
            >
              <img
                src="/images/hero-construction.jpg"
                alt="Preview Cover PDF"
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-45 transition-opacity"
              />
              <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 z-10">
                <Eye className="w-5 h-5 text-amber-400" />
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                  Pratinjau
                </span>
              </div>
              <div className="relative flex items-center justify-between">
                <span className="text-[7px] font-bold text-amber-400">
                  EDISI 2026
                </span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </div>
              <div className="relative">
                <p className="font-display font-extrabold text-[10px] leading-tight">
                  COMPANY PROFILE
                </p>
                <p className="text-[7px] text-amber-400 font-semibold mt-0.5">
                  {COMPANY_INFO.name}
                </p>
              </div>
              <div className="relative h-1 w-full bg-amber-500 rounded-full" />
            </Link>
            <div className="space-y-3">
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/15 border border-amber-400/30 px-2.5 py-1 rounded-full">
                Siap Cetak &amp; Kirim Email Tender
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl">
                Company Profile {COMPANY_INFO.name} (2026)
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dokumen resmi siap cetak &amp; dilampirkan untuk pengadaan,
                tender, dan registrasi vendor. Berisi legalitas SBU KBLI,
                pengalaman proyek, tenaga ahli, serta kontak resmi{" "}
                <strong className="text-white">{COMPANY_INFO.name}</strong>.
              </p>
            </div>
          </div>

          <div className="dark-glass rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-5">
              <FileText className="w-6 h-6 text-amber-400" />
              <h2 className="font-display font-extrabold text-xl text-white">
                Yang Ada di Dalam Dokumen (12 Halaman A4)
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pdfContents.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs text-slate-300 p-3 rounded-xl bg-navy-950/75 border border-slate-700/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dark-glass rounded-2xl p-6 shadow-xl">
            <h3 className="font-display font-bold text-white text-base mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Ringkasan Legalitas Prakualifikasi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-xl bg-navy-950/75 border border-slate-700/80 text-xs"
                >
                  <p className="font-bold text-amber-400">{c.code}</p>
                  <p className="font-semibold text-white mt-0.5">{c.name}</p>
                  <p className="font-mono text-[11px] text-slate-400 mt-1">
                    {c.certificate_number}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Lead Gate (Optional) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <PdfLeadGate />
        </div>
      </section>
    </div>
  );
}
