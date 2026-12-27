import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { getCmsData } from "@/lib/cms-store";
import { CATEGORY_LABELS, formatRupiah } from "@/lib/utils";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCmsData().projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen py-12 blueprint-grid">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/proyek"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-amber-400"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Portofolio
        </Link>

        <div className="dark-glass rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              {CATEGORY_LABELS[project.category]}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mt-3">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                {project.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-500" />
                Tahun {project.year}
              </span>
            </div>
          </div>

          {project.before_image_url && project.after_image_url ? (
            <div className="space-y-2">
              <BeforeAfterSlider
                beforeSrc={project.before_image_url}
                afterSrc={project.after_image_url}
                alt={project.title}
              />
              <p className="text-xs text-center text-slate-400">
                Geser untuk membandingkan kondisi Sebelum &amp; Sesudah renovasi.
              </p>
            </div>
          ) : (
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-navy-950 border border-slate-700/70">
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p className="text-slate-300 leading-relaxed">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-navy-950/75 border border-slate-700">
              <p className="text-[11px] uppercase font-bold text-slate-400">
                Klien
              </p>
              <p className="text-sm font-bold text-white mt-1">
                {project.client_name}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-navy-950/75 border border-slate-700">
              <p className="text-[11px] uppercase font-bold text-slate-400">
                Nilai Kontrak
              </p>
              <p className="text-sm font-bold text-amber-400 mt-1">
                {project.hide_value ? "—" : formatRupiah(project.contract_value)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-navy-950/75 border border-slate-700">
              <p className="text-[11px] uppercase font-bold text-slate-400">
                Skala Pekerjaan
              </p>
              <p className="text-sm font-bold text-white mt-1">
                {project.scale_label}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-navy-950/75 border border-slate-700">
              <p className="text-[11px] uppercase font-bold text-slate-400">
                Durasi
              </p>
              <p className="text-sm font-bold text-white mt-1">
                {project.duration_months} Bulan
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-amber-400 text-lg mb-3">
              Spesifikasi Teknis
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.specs.map((s) => (
                <div
                  key={s.label}
                  className="p-3.5 rounded-xl bg-navy-950/75 border border-slate-700/80 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-400">{s.label}</p>
                    <p className="text-sm font-bold text-white">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700/70 flex justify-end">
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm"
            >
              Diskusikan Proyek Serupa <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
