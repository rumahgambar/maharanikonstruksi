import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  HardHat,
  Route,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PROJECT_WORKFLOW_STEPS, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Layanan Teknik Sipil & Klasifikasi SBU",
  description:
    "Daftar layanan konstruksi gedung bertingkat, jalan & jembatan, drainase box culvert, renovasi industri, perencanaan DED & RAB, serta manajemen K3.",
};

const SERVICE_ICONS = [
  Building2,
  Route,
  Compass,
  Wrench,
  ClipboardCheck,
  HardHat,
];

export default function LayananPage() {
  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Kapabilitas Teknis"
        title="Layanan Teknik Sipil & Konstruksi"
        description="Didukung 6 klasifikasi SBU KBLI resmi (41015, 41016, 41019, 42101, 42102, 42201) serta tenaga ahli tetap bersertifikat untuk proyek swasta maupun pemerintah."
        breadcrumb="Layanan"
        stats={[
          { value: "6", label: "Klasifikasi SBU KBLI" },
          { value: "SNI", label: "Standar Mutu" },
          { value: "K3", label: "RKK Permen PUPR" },
          { value: "PHO/FHO", label: "Garansi Resmi" },
        ]}
      >
        <Link
          href="/kalkulator"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs shadow-lg"
        >
          Simulasi Biaya (RAB Kasar) <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/rfq"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs"
        >
          Konsultasi Gratis
        </Link>
      </PageHeader>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 blueprint-grid">
        {SERVICES.map((srv, idx) => {
          const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
          return (
            <div
              key={srv.id}
              className="group dark-glass rounded-2xl hover:border-amber-400/70 p-6 sm:p-8 shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 group-hover:bg-amber-500 group-hover:text-navy-950 flex items-center justify-center transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-400 bg-navy-950 border border-slate-700 px-2.5 py-1 rounded">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {srv.sbu_code}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  0{idx + 1}. {srv.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {srv.full_description}
                </p>
              </div>

              <div className="lg:col-span-5 bg-navy-950/75 rounded-xl p-5 border border-slate-700/80">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-3">
                  Ruang Lingkup &amp; Output Utama
                </h3>
                <ul className="space-y-2.5">
                  {srv.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                <Link
                  href="/rfq"
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs transition-colors shadow"
                >
                  Minta Penawaran <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      <section className="py-20 bg-navy-900 blueprint-grid-dark border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
              Metodologi Terstandar
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Alur Pelaksanaan Proyek (Survey – PHO/FHO)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROJECT_WORKFLOW_STEPS.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl dark-glass hover:border-amber-400/70 transition-colors"
              >
                <p className="text-3xl font-display font-extrabold text-amber-400">
                  {st.step}
                </p>
                <p className="font-display font-bold text-white text-sm mt-3 mb-1.5">
                  {st.title}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
