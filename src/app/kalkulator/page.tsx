import type { Metadata } from "next";
import { CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { RabCalculator } from "@/components/RabCalculator";

export const metadata: Metadata = {
  title: "Kalkulator Estimasi Biaya Konstruksi (RAB Kasar)",
  description:
    "Hitung estimasi awal biaya pembangunan gedung, gudang baja WF, jalan hotmix, dan renovasi industri berdasarkan zona IKK Indonesia.",
};

export default function KalkulatorPage() {
  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Simulasi Biaya Interaktif"
        title="Kalkulator Estimasi Biaya (RAB Kasar)"
        description="Alat bantu cepat bagi pemilik proyek, konsultan, dan panitia pengadaan untuk memperkirakan anggaran awal berbasis referensi AHSP 2026 & Indeks Kemahalan Konstruksi (IKK)."
        breadcrumb="Kalkulator RAB"
        stats={[
          { value: "4 Tipe", label: "Kategori Proyek" },
          { value: "4 Zona", label: "Indeks Wilayah IKK" },
          { value: "SNI", label: "Acuan Material" },
          { value: "PPN 11%", label: "Transparan PKP" },
        ]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 blueprint-grid">
        <RabCalculator />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl dark-glass">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center mb-3">
              <Info className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base mb-1.5">
              Mengapa Estimasi Kasar?
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Angka simulasi di atas memberi gambaran anggaran awal (±10–15%).
              RAB final selalu disusun dari gambar kerja DED, uji tanah SPT/CBR,
              dan survei harga material lokal terkini.
            </p>
          </div>
          <div className="p-6 rounded-2xl dark-glass">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base mb-1.5">
              Sudah Termasuk
            </h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• Material struktur &amp; arsitektur standar SNI</li>
              <li>• Upah tenaga kerja &amp; mandor berpengalaman</li>
              <li>• Peralatan kerja, mobilisasi &amp; biaya K3 (SMK3)</li>
              <li>• Pajak PPN 11% (Faktur Pajak resmi PKP)</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl dark-glass">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-white text-base mb-1.5">
              Belum Termasuk
            </h3>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• Biaya perizinan PBG / SLF &amp; pengurusan AMDAL</li>
              <li>• Pekerjaan khusus tanah lunak ekstrem (bore pile dalam)</li>
              <li>• Pengadaan interior loose furniture &amp; IT</li>
              <li>• Penyambungan daya listrik PLN &amp; PDAM baru</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
