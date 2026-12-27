import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioSection } from "@/components/PortfolioSection";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portofolio Proyek Konstruksi",
  description:
    "Jelajahi portofolio proyek gedung, jalan & jembatan, infrastruktur drainase, dan renovasi industri CV Maharani Konstruksi.",
};

export default function ProyekPage() {
  const { projects } = getCmsData();
  const totalVal = projects.reduce((sum, p) => sum + (p.contract_value || 0), 0);
  const totalM = (totalVal / 1_000_000_000).toFixed(2).replace(".", ",");

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Rekam Jejak Pekerjaan"
        title="Portofolio Proyek Interaktif"
        description="Filter berdasarkan kategori untuk meninjau spesifikasi teknis, nilai kontrak, lokasi, status PHO, dan galeri transformasi sebelum–sesudah renovasi."
        breadcrumb="Portofolio"
        stats={[
          { value: String(projects.length), label: "Total Proyek" },
          { value: `Rp ${totalM} M`, label: "Nilai Kumulatif" },
          { value: "6 SBU", label: "KBLI Resmi" },
          { value: "100%", label: "Penyelesaian PHO" },
        ]}
      >
        <Link
          href="/rfq"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs shadow-lg"
        >
          Diskusikan Proyek Anda <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeader>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 blueprint-grid">
        <PortfolioSection projects={projects} />
      </section>
    </div>
  );
}
