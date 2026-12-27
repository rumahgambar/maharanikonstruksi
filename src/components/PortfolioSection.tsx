"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  ArrowRight,
  Layers,
  X,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { PROJECTS } from "@/lib/data";
import type { Project, ProjectCategory } from "@/lib/types";
import { CATEGORY_LABELS, cn, formatRupiahShort } from "@/lib/utils";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

const FILTERS: { key: "semua" | ProjectCategory; label: string }[] = [
  { key: "semua", label: "Semua Proyek" },
  { key: "gedung", label: "Gedung" },
  { key: "jalan_jembatan", label: "Jalan & Jembatan" },
  { key: "infrastruktur", label: "Infrastruktur" },
  { key: "renovasi", label: "Renovasi" },
];

export function PortfolioSection({
  limit,
  projects = PROJECTS,
}: {
  limit?: number;
  projects?: Project[];
}) {
  const [active, setActive] = useState<"semua" | ProjectCategory>("semua");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = projects.filter((p) =>
    active === "semua" ? true : p.category === active
  );
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(f.key)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-semibold transition-all border cursor-pointer",
              active === f.key
                ? "bg-amber-500 text-navy-950 border-amber-400 shadow-lg shadow-amber-500/20"
                : "bg-navy-900/90 text-slate-300 border-slate-700 hover:border-amber-400/70 hover:text-white"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {displayed.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              className="group dark-glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-amber-400/70 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-navy-950/85 backdrop-blur text-amber-400 text-[11px] font-bold uppercase tracking-wider border border-slate-700/80">
                    {CATEGORY_LABELS[project.category]}
                  </span>
                  {project.before_image_url && (
                    <span className="px-2 py-1 rounded-md bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider">
                      Before / After
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  {!project.hide_value && (
                    <span className="text-xs font-semibold bg-navy-950/75 px-2.5 py-1 rounded-md border border-slate-700/60">
                      {formatRupiahShort(project.contract_value)}
                    </span>
                  )}
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded-full",
                      project.status === "selesai"
                        ? "bg-emerald-500/25 text-emerald-300 border border-emerald-400/40"
                        : "bg-amber-500/25 text-amber-300 border border-amber-400/40"
                    )}
                  >
                    {project.status === "selesai" ? "PHO Selesai" : "Berjalan"}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {project.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {project.year}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-lg leading-snug mb-2 group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-2 mb-4">
                  {project.summary}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-700/70 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    {project.scale_label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    Detail Teknis
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-navy-900 text-slate-100 rounded-2xl shadow-2xl overflow-hidden border border-slate-700 my-auto max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-navy-900 text-white">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {CATEGORY_LABELS[selected.category]} · {selected.year}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300"
                  aria-label="Tutup modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                {selected.before_image_url && selected.after_image_url ? (
                  <div className="space-y-2">
                    <BeforeAfterSlider
                      beforeSrc={selected.before_image_url}
                      afterSrc={selected.after_image_url}
                      alt={selected.title}
                    />
                    <p className="text-xs text-slate-500 text-center">
                      Geser garis kuning ke kiri/kanan untuk melihat transformasi
                      sebelum dan sesudah renovasi.
                    </p>
                  </div>
                ) : (
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-900">
                    <img
                      src={selected.image_url}
                      alt={selected.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h3 className="font-display font-extrabold text-2xl text-white mb-2">
                    {selected.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selected.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-navy-950/80 border border-slate-700">
                    <p className="text-[11px] uppercase text-slate-400 font-semibold">
                      Klien
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {selected.client_name}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-navy-950/80 border border-slate-700">
                    <p className="text-[11px] uppercase text-slate-400 font-semibold">
                      Nilai Kontrak
                    </p>
                    <p className="text-xs font-bold text-amber-400 mt-1">
                      {selected.hide_value
                        ? "—"
                        : formatRupiahShort(selected.contract_value)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-navy-950/80 border border-slate-700">
                    <p className="text-[11px] uppercase text-slate-400 font-semibold">
                      Skala
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {selected.scale_label}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-navy-950/80 border border-slate-700">
                    <p className="text-[11px] uppercase text-slate-400 font-semibold">
                      Lokasi
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {selected.location}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider mb-3">
                    Spesifikasi Teknis Utama
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selected.specs.map((sp) => (
                      <div
                        key={sp.label}
                        className="flex items-start gap-2.5 p-3 rounded-lg bg-navy-950/70 border border-slate-700/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] text-slate-400 font-medium">
                            {sp.label}
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {sp.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-700">
                  <Link
                    href={`/proyek/${selected.slug}`}
                    className="px-4 py-2.5 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:border-amber-400 hover:text-amber-400"
                  >
                    Buka Halaman Proyek
                  </Link>
                  <Link
                    href="/rfq"
                    className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 text-sm font-bold"
                  >
                    Minta Penawaran Serupa
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
