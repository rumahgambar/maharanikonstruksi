"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { rfqSchema } from "@/lib/validation";
import { COMPANY_INFO } from "@/lib/data";
import { formatRupiah } from "@/lib/utils";

interface RfqFormProps {
  defaultCategory?: string;
  defaultEstimatedRab?: number;
}

const INPUT_CLS =
  "w-full rounded-lg border border-slate-700 bg-navy-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500";

export function RfqForm({
  defaultCategory = "gedung",
  defaultEstimatedRab,
}: RfqFormProps) {
  const [form, setForm] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone: "",
    project_category: (
      ["gedung", "jalan_jembatan", "infrastruktur", "renovasi", "konsultasi"].includes(
        defaultCategory
      )
        ? defaultCategory
        : "gedung"
    ) as "gedung" | "jalan_jembatan" | "infrastruktur" | "renovasi" | "konsultasi",
    location: "",
    estimated_budget: "Rp 1 – 5 Miliar",
    target_timeline: "Q1 2027",
    description: defaultEstimatedRab
      ? `Mengajukan penawaran resmi berdasarkan simulasi kalkulator RAB sebesar ${formatRupiah(
          defaultEstimatedRab
        )}. Mohon dijadwalkan survey lokasi.`
      : "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState<{
    reference_code: string;
    mode: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");

    const parsed = rfqSchema.safeParse({
      ...form,
      estimated_rab_value: defaultEstimatedRab,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Gagal mengirim permintaan penawaran.");
        return;
      }
      setSuccess({
        reference_code: json.reference_code,
        mode: json.mode,
      });
    } catch {
      setServerError("Terjadi gangguan koneksi. Silakan coba kembali.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    const waText = encodeURIComponent(
      `Halo Tim Tender CV Maharani Konstruksi, saya telah mengirim RFQ dengan kode referensi ${success.reference_code} atas nama ${form.full_name} (${form.company_name}). Mohon konfirmasi jadwal survey.`
    );
    return (
      <div className="dark-glass rounded-2xl border-emerald-500/40 shadow-2xl p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-navy-950 border border-slate-700 text-amber-400 font-mono text-xs font-bold mb-2">
            {success.reference_code}
          </span>
          <h3 className="font-display font-extrabold text-2xl text-white">
            Permintaan Penawaran Diterima!
          </h3>
          <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto">
            Terima kasih, <strong className="text-white">{form.full_name}</strong>. Tim estimator kami
            akan meninjau kebutuhan proyek Anda dan menghubungi dalam waktu{" "}
            <strong className="text-amber-400">maksimal 1×24 jam kerja</strong>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Konfirmasi Cepat via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="px-5 py-3 rounded-xl border border-slate-600 text-slate-200 font-semibold text-sm hover:border-amber-400 cursor-pointer"
          >
            Kirim RFQ Lainnya
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="dark-glass rounded-2xl shadow-2xl p-6 sm:p-8 space-y-5"
      noValidate
    >
      {defaultEstimatedRab && (
        <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-xs text-amber-200 flex items-center justify-between gap-2">
          <span>Terlampir dari Kalkulator RAB Kasar:</span>
          <strong className="font-display text-sm text-amber-400">
            {formatRupiah(defaultEstimatedRab)}
          </strong>
        </div>
      )}

      {serverError && (
        <div className="p-3 rounded-lg bg-red-500/15 border border-red-400/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Nama Lengkap *
          </label>
          <input
            type="text"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Contoh: Ir. Budi Santoso"
            className={INPUT_CLS}
          />
          {errors.full_name && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.full_name}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Nama Perusahaan / Instansi *
          </label>
          <input
            type="text"
            value={form.company_name}
            onChange={(e) => setForm({ ...form, company_name: e.target.value })}
            placeholder="Contoh: PT Maju Bersama"
            className={INPUT_CLS}
          />
          {errors.company_name && (
            <p className="text-[11px] text-rose-400 mt-1">
              {errors.company_name}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Email Resmi *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nama@perusahaan.co.id"
            className={INPUT_CLS}
          />
          {errors.email && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            No. WhatsApp / Telepon *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="0812-xxxx-xxxx"
            className={INPUT_CLS}
          />
          {errors.phone && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Kategori Proyek *
          </label>
          <select
            value={form.project_category}
            onChange={(e) =>
              setForm({
                ...form,
                project_category: e.target.value as typeof form.project_category,
              })
            }
            className={INPUT_CLS}
          >
            <option value="gedung">Konstruksi Gedung / Pabrik</option>
            <option value="jalan_jembatan">Jalan &amp; Jembatan</option>
            <option value="infrastruktur">Infrastruktur &amp; Drainase</option>
            <option value="renovasi">Renovasi &amp; Fit-Out</option>
            <option value="konsultasi">Konsultasi DED / RAB</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Lokasi Proyek *
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Kota / Kabupaten, Provinsi"
            className={INPUT_CLS}
          />
          {errors.location && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.location}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Kisaran Anggaran / Nilai Tender
          </label>
          <select
            value={form.estimated_budget}
            onChange={(e) =>
              setForm({ ...form, estimated_budget: e.target.value })
            }
            className={INPUT_CLS}
          >
            <option>&lt; Rp 1 Miliar</option>
            <option>Rp 1 – 5 Miliar</option>
            <option>Rp 5 – 15 Miliar</option>
            <option>Rp 15 – 50 Miliar</option>
            <option>&gt; Rp 50 Miliar</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Target Mulai Pelaksanaan
          </label>
          <select
            value={form.target_timeline}
            onChange={(e) =>
              setForm({ ...form, target_timeline: e.target.value })
            }
            className={INPUT_CLS}
          >
            <option>Segera (1–2 bulan)</option>
            <option>Q1 2027</option>
            <option>Q2 2027</option>
            <option>Tahun Anggaran Berikutnya</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1.5">
          Ruang Lingkup &amp; Spesifikasi Awal *
        </label>
        <textarea
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Jelaskan jenis bangunan/pekerjaan, perkiraan luas, ketersediaan gambar DED/BQ, atau jadwal tender..."
          className={INPUT_CLS}
        />
        {errors.description && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.description}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-70 text-navy-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Mengirim Permintaan...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Kirim Permintaan Penawaran (RFQ)
          </>
        )}
      </button>
    </form>
  );
}
