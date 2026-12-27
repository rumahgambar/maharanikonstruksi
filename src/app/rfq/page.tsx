import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageHeader } from "@/components/PageHeader";
import { RfqForm } from "@/components/RfqForm";
import { OfficeMap } from "@/components/OfficeMap";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Permintaan Penawaran (RFQ)",
  description:
    "Kirim permintaan penawaran (RFQ), undangan tender, atau jadwal survey lokasi gratis kepada tim estimator CV Maharani Konstruksi.",
};

const NEXT_STEPS = [
  {
    step: "1",
    title: "Validasi & Kode Referensi",
    desc: "Sistem menerbitkan nomor tiket RFQ-XXXXXXXX dan mengirim notifikasi ke divisi tender.",
  },
  {
    step: "2",
    title: "Koordinasi & Survey Lokasi",
    desc: "Tim Quantity Surveyor menghubungi Anda dalam ≤ 1×24 jam kerja untuk menjadwalkan survey gratis.",
  },
  {
    step: "3",
    title: "Penawaran Resmi & Kurva-S",
    desc: "Dokumen RAB/BQ terperinci berbasis AHSP, spesifikasi SNI, dan jadwal kerja dikirimkan.",
  },
];

export default async function RfqPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; estimasi?: string }>;
}) {
  const sp = await searchParams;
  const est = sp.estimasi ? Number(sp.estimasi) : undefined;
  const { companyInfo: COMPANY_INFO } = getCmsData();
  const waHref = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Halo Divisi Tender ${COMPANY_INFO.name}, saya ingin berkonsultasi langsung mengenai penawaran proyek.`
  )}`;

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Request For Quotation"
        title="Ajukan Permintaan Penawaran (RFQ)"
        description="Data tervalidasi otomatis & terintegrasi ke database tender kami. Tim Quantity Surveyor akan merespons dalam maksimal 1×24 jam kerja."
        breadcrumb="Permintaan Penawaran (RFQ)"
        stats={[
          { value: "≤ 24 Jam", label: "Respon Estimator" },
          { value: "Gratis", label: "Survey Lokasi" },
          { value: "NDA", label: "Kerahasiaan Gambar" },
          { value: "AHSP", label: "RAB Transparan" },
        ]}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start blueprint-grid">
        <div className="lg:col-span-7">
          <RfqForm
            defaultCategory={sp.kategori}
            defaultEstimatedRab={Number.isFinite(est) ? est : undefined}
          />
        </div>

        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          {/* Contact card */}
          <div className="bg-navy-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5 blueprint-grid-dark">
            <h2 className="font-display font-bold text-xl">
              Kontak Resmi Divisi Tender
            </h2>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-[11px] uppercase tracking-wider">
                    Kantor Pusat
                  </p>
                  <p className="text-xs mt-0.5">{COMPANY_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-[11px] uppercase tracking-wider">
                    Wilayah Operasional
                  </p>
                  <p className="text-xs mt-0.5">{COMPANY_INFO.branchAddress}</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-xs">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-3 text-xs">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {(COMPANY_INFO.emails && COMPANY_INFO.emails.length > 0
                    ? COMPANY_INFO.emails
                    : [COMPANY_INFO.email]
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
              <li className="flex items-center gap-3 text-xs">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.workingHours}</span>
              </li>
            </ul>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Chat Cepat via WhatsApp
            </a>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              Seluruh dokumen gambar &amp; BQ tender dijaga kerahasiaannya (NDA).
            </div>
          </div>

          {/* Process timeline */}
          <div className="dark-glass rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              Alur Setelah Mengirim RFQ
            </h3>
            <div className="space-y-3">
              {NEXT_STEPS.map((st) => (
                <div key={st.step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-navy-950 font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {st.step}
                  </span>
                  <div>
                    <p className="font-bold text-xs text-white">{st.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OfficeMap
          companyInfo={COMPANY_INFO}
          title={`Lokasi Kantor ${COMPANY_INFO.name}`}
        />
      </section>
    </div>
  );
}
