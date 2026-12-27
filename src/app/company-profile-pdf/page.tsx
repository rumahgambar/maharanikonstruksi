"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, FileDown, FileText } from "lucide-react";

export default function CompanyProfilePdfPage() {
  const inlineUrl = "/api/company-profile-pdf?inline=1";
  const downloadUrl = "/api/company-profile-pdf";

  return (
    <div className="min-h-screen bg-navy-950 text-white flex flex-col">
      {/* Top Toolbar */}
      <header className="sticky top-0 z-30 bg-navy-900/95 backdrop-blur border-b border-slate-800 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/tender"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-navy-950 border border-slate-700 text-slate-200 hover:border-amber-400 hover:text-amber-400 text-xs font-semibold transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Kembali ke Tender</span>
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-white truncate">
                Pratinjau Company Profile PDF (12 Halaman A4)
              </p>
              <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                Menampilkan file PDF asli edisi 2026 — tema Architectural Monograph
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={inlineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-amber-400 text-slate-200 hover:text-amber-400 text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tab Baru</span>
          </a>
          <a
            href={downloadUrl}
            download="CV-Maharani-Konstruksi-Company-Profile-2026.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
          >
            <FileDown className="w-4 h-4" />
            Unduh PDF
          </a>
        </div>
      </header>

      {/* Live PDF Viewer synced 100% with /api/company-profile-pdf */}
      <main className="flex-1 w-full bg-navy-950 p-2 sm:p-4 flex flex-col">
        <iframe
          src={inlineUrl}
          title="Pratinjau Company Profile PDF CV Maharani Konstruksi 2026"
          className="w-full flex-1 min-h-[calc(100vh-5.5rem)] rounded-xl border border-slate-800 bg-white shadow-2xl"
        />
      </main>
    </div>
  );
}
