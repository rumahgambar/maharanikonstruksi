import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileDown,
  HardHat,
  Route,
  ShieldCheck,
  Star,
  Wrench,
  Compass,
  ClipboardCheck,
  BookOpen,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { PortfolioSection } from "@/components/PortfolioSection";
import { RabCalculator } from "@/components/RabCalculator";
import { getCmsData } from "@/lib/cms-store";
import { PROJECT_WORKFLOW_STEPS } from "@/lib/data";

export const dynamic = "force-dynamic";

const SERVICE_ICONS = [
  Building2,
  Route,
  Compass,
  Wrench,
  ClipboardCheck,
  HardHat,
];

export default function HomePage() {
  const {
    companyInfo,
    projects,
    services: SERVICES,
    teamMembers: TEAM_MEMBERS,
    certifications: CERTIFICATIONS,
    testimonials: TESTIMONIALS,
    blogPosts: BLOG_POSTS,
  } = getCmsData();

  return (
    <div className="bg-navy-950 text-slate-100">
      {/* 1. HERO */}
      <HomeHero companyInfo={companyInfo} />

      {/* 2. SERVICES */}
      <section className="py-20 bg-navy-900 blueprint-grid-dark border-t border-slate-800/80 relative overflow-hidden">
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-amber-500/8 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                Layanan Teknik Sipil
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Solusi Konstruksi Terpadu dari DED hingga PHO–FHO
              </h2>
            </div>
            <Link
              href="/layanan"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
            >
              Lihat Semua Layanan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={srv.id}
                  className="group p-6 rounded-2xl dark-glass hover:border-amber-400/70 hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 group-hover:bg-amber-500 group-hover:text-navy-950 flex items-center justify-center transition-colors border border-amber-500/25">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-navy-950/90 border border-slate-700 text-amber-400">
                      {srv.category_code}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {srv.short_description}
                  </p>
                  <ul className="space-y-1.5 mt-auto pt-3 border-t border-slate-700/70">
                    {srv.deliverables.slice(0, 2).map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROJECT PORTFOLIO */}
      <section className="py-20 bg-navy-950 border-t border-slate-800/80 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                Portofolio Proyek Interaktif
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Rekam Jejak Pekerjaan Terbukti
              </h2>
              <p className="text-sm text-slate-400 mt-2 max-w-xl">
                Pilih kategori proyek untuk melihat spesifikasi teknis, nilai
                kontrak, lokasi, dan perbandingan foto sebelum–sesudah renovasi.
              </p>
            </div>
            <Link
              href="/proyek"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              Semua Portofolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <PortfolioSection projects={projects} />
        </div>
      </section>

      {/* 4. WORKFLOW */}
      <section className="py-20 bg-gradient-to-b from-navy-900 to-navy-950 text-white blueprint-grid-dark border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
              Metodologi Kerja Profesional
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              Alur Proyek Transparan dari Awal hingga Serah Terima
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROJECT_WORKFLOW_STEPS.map((st) => (
              <div
                key={st.step}
                className="relative p-5 rounded-2xl dark-glass hover:border-amber-400/60 transition-colors"
              >
                <span className="font-display font-extrabold text-3xl text-amber-400/90">
                  {st.step}
                </span>
                <h3 className="font-display font-bold text-white text-base mt-3 mb-2">
                  {st.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALCULATOR RAB */}
      <section className="py-20 bg-navy-950 blueprint-grid border-t border-slate-800/80 relative overflow-hidden">
        <div className="absolute -bottom-32 left-10 w-96 h-96 rounded-full bg-sky-500/8 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
              Simulasi Anggaran Cepat
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Hitung Estimasi Biaya Awal Proyek Anda
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Dapatkan gambaran awal kebutuhan dana konstruksi lengkap dengan
              proporsi material SNI, upah, peralatan, dan K3.
            </p>
          </div>
          <RabCalculator />
        </div>
      </section>

      {/* 6. LEGALITAS & TENAGA AHLI */}
      <section className="py-20 bg-navy-900 border-t border-slate-800/80 blueprint-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                Legalitas &amp; Kepatuhan Tender
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Dokumen Resmi Lengkap &amp; Terverifikasi
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-xl dark-glass hover:border-emerald-400/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-extrabold text-amber-400">
                      {c.code}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <p className="text-sm font-bold text-white leading-snug">
                    {c.name}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">{c.issuer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Engineers */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                  Tenaga Ahli Bersertifikat
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Struktur Inti SKA / SKT
                </h2>
              </div>
              <Link
                href="/profil"
                className="text-xs font-bold text-amber-400 hover:text-amber-300"
              >
                Lihat Semua →
              </Link>
            </div>
            <div className="space-y-3">
              {TEAM_MEMBERS.map((tm) => (
                <div
                  key={tm.id}
                  className="p-4 rounded-xl dark-glass flex items-center justify-between gap-4 hover:border-amber-400/50 transition-colors"
                >
                  <div>
                    <p className="font-display font-bold text-white text-sm">
                      {tm.full_name}
                    </p>
                    <p className="text-xs text-slate-400">{tm.position}</p>
                    <span className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-amber-400">
                      {tm.certification_type}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-white">
                      {tm.experience_years} Thn
                    </p>
                    <p className="text-[10px] text-slate-400">Pengalaman</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      {TESTIMONIALS.length > 0 && (
      <section className="py-20 bg-navy-950 border-t border-slate-800/80 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
              Testimoni Klien &amp; Mitra
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Testimoni Klien &amp; Pengguna Jasa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-5 rounded-2xl dark-glass flex flex-col hover:border-amber-400/50 transition-colors"
              >
                <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-700/70 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display font-bold text-white text-sm">
                      {t.client_name}
                    </p>
                    {t.is_verified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        Terverifikasi
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    {t.client_role}, {t.company_name}
                  </p>
                  {(t.work_type || t.project_year) && (
                    <p className="text-[11px] text-amber-400/80 font-mono">
                      {[t.work_type, t.project_year].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 8. BLOG */}
      <section className="py-20 bg-navy-900 border-t border-slate-800/80 blueprint-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">
                Edukasi Konstruksi
              </p>
              <h2 className="font-display font-extrabold text-3xl text-white">
                Wawasan Teknis, Tender &amp; Regulasi SNI
              </h2>
            </div>
            <Link
              href="/artikel"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300"
            >
              Semua Artikel <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/artikel/${post.slug}`}
                className="group dark-glass rounded-2xl overflow-hidden hover:border-amber-400/70 transition-all flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-navy-950">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <span className="font-bold text-amber-400 uppercase">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> {post.read_time_minutes}{" "}
                      mnt baca
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-base leading-snug mb-2 group-hover:text-amber-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-auto">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TENDER & PDF CTA */}
      <section className="py-16 bg-gradient-to-r from-navy-950 via-navy-800 to-navy-950 text-white border-t border-slate-700/80 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
              Siap Mengikuti Tender Pemerintah &amp; Swasta
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
              Butuh Dokumen Company Profile &amp; Penawaran Resmi?
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Unduh PDF marketing siap cetak lengkap dengan legalitas SBU, daftar
              armada, portofolio, dan kontak resmi divisi tender.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/tender"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm shadow-lg"
            >
              <FileDown className="w-4 h-4" />
              Unduh PDF Tender
            </Link>
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-500 hover:border-amber-400 text-white font-semibold text-sm"
            >
              Kirim Undangan RFQ
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
