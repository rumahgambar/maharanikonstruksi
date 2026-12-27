import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Target,
  Truck,
  Users,
  ArrowRight,
  Clock,
  FileDown,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  CERTIFICATIONS,
  COMPANY_INFO,
  EQUIPMENT_LIST,
  TEAM_MEMBERS,
} from "@/lib/data";
import { OrgChart } from "@/components/OrgChart";
import { OfficeMap } from "@/components/OfficeMap";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil Perusahaan & Tenaga Ahli SKA/SKT",
  description:
    "Sejarah, visi misi, struktur organisasi tenaga ahli, legalitas SBU KBLI, NIB, NPWP, K3, dan armada peralatan milik sendiri CV MAHARANI.",
};

const MILESTONES = [
  {
    year: "2015",
    title: "Awal Pendirian",
    desc: "CV MAHARANI resmi didirikan di Kecamatan Puhpelem, Kabupaten Wonogiri, Jawa Tengah, dengan komitmen menjalankan pekerjaan jasa konstruksi sipil secara tertib administrasi dan sesuai spesifikasi teknis.",
  },
  {
    year: "2016",
    title: "Infrastruktur Kecamatan Puhpelem",
    desc: "Menyelesaikan tiga paket pekerjaan di Kecamatan Puhpelem: Peningkatan Jalan Lingkar, Pembangunan Trotoir Jalan Depan Kecamatan, dan Pembangunan Gedung/Kantor Kecamatan Puhpelem.",
  },
  {
    year: "2021",
    title: "Rehabilitasi Jaringan Irigasi DAK",
    desc: "Memperluas pengalaman ke sektor sumber daya air melalui proyek Rehabilitasi Jaringan DI. Warung di Desa Tanggulangin, Kecamatan Jatisrono, Kabupaten Wonogiri.",
  },
  {
    year: "2023",
    title: "Kemitraan Dinas PU Kab. Wonogiri",
    desc: "Dipercaya melaksanakan Pemeliharaan Belanja Jaringan Irigasi DI Kebonagung untuk Sub Kegiatan Operasi & Pemeliharaan Jaringan Irigasi Permukaan Tahun Anggaran 2023.",
  },
  {
    year: "2026",
    title: "Penguatan Legalitas & Digitalisasi",
    desc: "Memiliki 6 klasifikasi SBU KBLI aktif, 23 unit peralatan milik sendiri, serta meluncurkan portal profil perusahaan dan informasi tender digital di maharanikonstruksi.web.id.",
  },
];

function getInitials(name: string) {
  return name
    .replace(/Ir\.|M\.T\.|S\.T\.|M\.M\.|A\.Md\.T\./g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export default function ProfilPage() {
  const { companyInfo } = getCmsData();
  const displayDomain = companyInfo.website
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  const milestones = MILESTONES.map((m) =>
    m.year === "2026"
      ? { ...m, desc: m.desc.replace("maharanikonstruksi.web.id", displayDomain) }
      : m
  );
  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Profil Perusahaan"
        title={COMPANY_INFO.name}
        description={`Berdiri sejak ${COMPANY_INFO.foundedYear}, kami bertumbuh menjadi mitra konstruksi sipil terpercaya dengan dukungan tenaga ahli bersertifikat SKA/SKT, armada milik sendiri, dan kepatuhan regulasi penuh.`}
        breadcrumb="Profil Perusahaan"
        stats={[
          { value: `${new Date().getFullYear() - COMPANY_INFO.foundedYear} Thn`, label: "Sejak 2015" },
          { value: "5", label: "Proyek Selesai" },
          { value: "6", label: "SBU KBLI Aktif" },
          { value: "100%", label: "Ketepatan PHO" },
        ]}
      >
        <Link
          href="/tender"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs shadow-lg"
        >
          <FileDown className="w-4 h-4" />
          Unduh Company Profile PDF
        </Link>
        <Link
          href="/rfq"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs"
        >
          Hubungi Divisi Tender <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeader>

      {/* Visi & Misi */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 blueprint-grid">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative overflow-hidden p-8 rounded-2xl dark-glass shadow-xl border-t-2 border-t-amber-400">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-navy-950 flex items-center justify-center mb-5 shadow-lg shadow-amber-500/20">
              <Target className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-1">
              Arah Strategis
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-4">
              Visi Kami
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Menjadi perusahaan jasa konstruksi sipil dan infrastruktur di
              Wonogiri dan sekitarnya yang mengutamakan ketepatan spesifikasi
              teknis, jadwal pelaksanaan terukur, mutu berstandar SNI, dan
              penerapan keselamatan kerja (K3).
            </p>
          </div>

          <div className="p-8 rounded-2xl dark-glass shadow-xl border-t-2 border-t-emerald-400">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mb-5">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-1">
              Komitmen Eksekusi
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-4">
              Misi Kami
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                "Menghadirkan pekerjaan konstruksi bermutu SNI dengan manajemen QC/QA ketat.",
                "Menerapkan Rencana Keselamatan Konstruksi (RKK) di setiap lokasi proyek sesuai regulasi PUPR.",
                "Memberikan transparansi RAB, jadwal Kurva-S, dan pelaporan progres digital.",
                "Mengembangkan SDM teknik sipil bersertifikat SKA/SKT secara berkelanjutan.",
              ].map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline Sejarah */}
      <section className="py-16 bg-navy-900 blueprint-grid-dark border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-amber-400" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Jejak Pertumbuhan
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Sejarah &amp; Tonggak Pencapaian
              </h2>
            </div>
          </div>

          {/* Narasi Sejarah Perusahaan */}
          <div className="mb-8 p-6 sm:p-8 rounded-2xl dark-glass border-l-4 border-l-amber-400 space-y-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">CV MAHARANI</strong> berdiri pada
              tahun <strong className="text-amber-300">2015</strong> di
              Kecamatan Puhpelem, Kabupaten Wonogiri, Provinsi Jawa Tengah.
              Berangkat dari semangat membangun infrastruktur daerah yang kokoh
              dan tepat guna, perusahaan memulai kiprahnya di bidang pekerjaan
              teknik sipil—mulai dari pembangunan gedung pemerintahan,
              peningkatan jalan, hingga fasilitas pendukung ruang publik.
            </p>
            <p>
              Seiring berjalannya waktu, CV MAHARANI terus memperkuat kapasitas
              teknis, administrasi, dan kesiapan armada. Kepercayaan instansi
              pemerintah di Kabupaten Wonogiri tercermin dari penyelesaian
              berbagai paket pekerjaan strategis di sektor{" "}
              <strong className="text-white">
                jalan, trotoir, gedung kantor kecamatan, serta rehabilitasi dan
                pemeliharaan jaringan irigasi
              </strong>{" "}
              sesuai kontrak dan spesifikasi yang ditetapkan.
            </p>
            <p>
              Memasuki era konstruksi modern, CV MAHARANI didukung oleh{" "}
              <strong className="text-white">6 klasifikasi SBU KBLI aktif</strong>{" "}
              (gedung kesehatan, pendidikan, gedung lainnya, jalan, jembatan,
              serta irigasi dan drainase),{" "}
              <strong className="text-white">
                23 unit peralatan operasional milik sendiri
              </strong>
              , serta tim inti berpengalaman yang mengedepankan ketepatan
              jadwal, mutu sesuai standar SNI, dan penerapan keselamatan kerja
              (K3). Melalui platform{" "}
              <strong className="text-amber-300">
                {displayDomain}
              </strong>
              , kami menghadirkan transparansi informasi profil perusahaan dan
              portofolio untuk memudahkan calon mitra maupun instansi pengguna
              jasa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {milestones.map((m, idx) => (
              <div
                key={m.year}
                className="relative p-5 rounded-2xl dark-glass hover:border-amber-400/70 transition-colors flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display font-extrabold text-2xl text-amber-400">
                    {m.year}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-navy-950/80 border border-slate-700 text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
                <div className="h-[2px] w-10 bg-amber-400/70 mb-3" />
                <h3 className="font-display font-bold text-white text-sm mb-2">
                  {m.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Organisasi Tenaga Ahli */}
      <section className="py-16 bg-navy-950 border-b border-slate-800/80 blueprint-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  Sumber Daya Manusia
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Tenaga Ahli Bersertifikat (SKA / SKT)
                </h2>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              Terdaftar Resmi LPJK PUPR
            </span>
          </div>

          <OrgChart />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM_MEMBERS.map((tm) => (
              <div
                key={tm.id}
                className="group p-6 rounded-2xl dark-glass hover:border-amber-400/70 transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-navy-950 font-display font-extrabold text-sm flex items-center justify-center shadow">
                    {getInitials(tm.full_name)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy-950/80 border border-slate-700 text-slate-300">
                    {tm.experience_years} Thn Exp
                  </span>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                  {tm.department}
                </p>
                <h3 className="font-display font-bold text-white text-lg leading-snug">
                  {tm.full_name}
                </h3>
                <p className="text-sm text-slate-400 mb-4">{tm.position}</p>

                <div className="p-3 rounded-xl bg-navy-950/75 border border-slate-700/80 space-y-1 text-xs">
                  <p className="font-bold text-amber-400">
                    {tm.certification_type}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    No: {tm.certification_no}
                  </p>
                  <p className="text-[11px] text-slate-300 pt-1">
                    {tm.specialization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legalitas & Armada */}
      <section className="py-16 bg-navy-900 blueprint-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                  Kepatuhan Tender
                </p>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Legalitas &amp; Sertifikasi Lengkap
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="p-5 rounded-2xl dark-glass hover:border-emerald-400/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded bg-navy-950 border border-slate-700 text-amber-400">
                        {c.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-white text-sm mt-2 leading-snug">
                      {c.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{c.issuer}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-700/70 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-300 truncate pr-2">
                      {c.certificate_number}
                    </span>
                    <span className="font-semibold text-emerald-400 shrink-0">
                      {c.valid_until}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-amber-400" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                    Dukungan Operasional
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    Daftar Peralatan &amp; Armada Kerja
                  </h2>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                <span className="px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300">
                  {EQUIPMENT_LIST.length} Jenis Alat
                </span>
                <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                  {EQUIPMENT_LIST.reduce((s, e) => s + e.quantity, 0)} Total Unit
                </span>
                <span className="px-3 py-1.5 rounded-full bg-navy-950 border border-slate-700 text-slate-200">
                  Status: Milik Sendiri
                </span>
              </div>
            </div>

            <div className="dark-glass rounded-2xl overflow-x-auto shadow-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-950 text-amber-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3.5 text-center w-12">No</th>
                    <th className="px-4 py-3.5 w-24">Foto</th>
                    <th className="px-4 py-3.5">Nama Peralatan</th>
                    <th className="px-4 py-3.5">Merk / Tipe</th>
                    <th className="px-4 py-3.5 text-center">Tahun</th>
                    <th className="px-4 py-3.5">Kapasitas</th>
                    <th className="px-4 py-3.5 text-center">Jumlah</th>
                    <th className="px-4 py-3.5 text-center">Kondisi</th>
                    <th className="px-4 py-3.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {EQUIPMENT_LIST.map((eq, idx) => (
                    <tr key={eq.id} className="hover:bg-navy-900/60">
                      <td className="px-4 py-2.5 text-center text-slate-400 font-mono">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-2.5">
                        {eq.image_url ? (
                          <div className="w-20 h-14 flex items-center justify-center shrink-0">
                            <img
                              src={eq.image_url}
                              alt={`${eq.name} ${eq.brand ?? ""}`}
                              className="max-w-full max-h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                            />
                          </div>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-white">
                        {eq.name}
                      </td>
                      <td className="px-4 py-2.5 text-slate-300">
                        {eq.brand && eq.brand !== "-" ? eq.brand : "—"}
                      </td>
                      <td className="px-4 py-2.5 text-center text-slate-300 font-mono">
                        {eq.year_acquired}
                      </td>
                      <td className="px-4 py-2.5 text-slate-300">
                        {eq.capacity}
                      </td>
                      <td className="px-4 py-2.5 text-center font-bold text-amber-400">
                        {eq.quantity}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-semibold">
                          {eq.condition}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            eq.ownership === "Milik Sendiri"
                              ? "bg-amber-500/15 border-amber-400/35 text-amber-300"
                              : eq.ownership === "Dukungan"
                              ? "bg-sky-500/15 border-sky-400/35 text-sky-300"
                              : "bg-slate-700/40 border-slate-600 text-slate-300"
                          }`}
                        >
                          {eq.ownership}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Peta Lokasi Kantor */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OfficeMap
          companyInfo={companyInfo}
          title={`Lokasi Kantor Pusat ${companyInfo.name}`}
        />
      </section>
    </div>
  );
}
