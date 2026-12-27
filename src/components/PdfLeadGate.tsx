"use client";

import { useState } from "react";
import Link from "next/link";
import { FileDown, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { pdfLeadSchema } from "@/lib/validation";

const INPUT_CLS =
  "w-full rounded-lg border border-slate-700 bg-navy-950/90 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500";

export function PdfLeadGate() {
  const [form, setForm] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone: "",
    purpose: "tender" as
      | "tender"
      | "vendor_list"
      | "penawaran_langsung"
      | "referensi",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [downloaded, setDownloaded] = useState(false);

  async function triggerPdfDownload() {
    const pdfRes = await fetch("/api/company-profile-pdf");
    if (!pdfRes.ok) {
      throw new Error("Gagal membuat file PDF. Silakan coba lagi.");
    }
    const blob = await pdfRes.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "CV-MAHARANI-Company-Profile-2026.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError("");
    setErrors({});

    const hasAnyInput =
      form.full_name.trim() !== "" ||
      form.company_name.trim() !== "" ||
      form.email.trim() !== "" ||
      form.phone.trim() !== "";

    setLoading(true);
    try {
      if (hasAnyInput) {
        const parsed = pdfLeadSchema.safeParse(form);
        if (!parsed.success) {
          const fe: Record<string, string> = {};
          parsed.error.issues.forEach((i) => {
            const k = String(i.path[0] || "form");
            if (!fe[k]) fe[k] = i.message;
          });
          setErrors(fe);
          setLoading(false);
          return;
        }

        const res = await fetch("/api/pdf-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        if (!res.ok) {
          console.warn("Gagal menyimpan lead opsional, lanjut mengunduh PDF.");
        }
      }

      await triggerPdfDownload();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Gagal terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="dark-glass rounded-2xl shadow-2xl p-6 sm:p-8 space-y-4"
      noValidate
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
        <FileDown className="w-3.5 h-3.5" />
        Dokumen Company Profile Resmi (PDF A4)
      </div>
      <h3 className="font-display font-extrabold text-xl text-white">
        Unduh Company Profile 2026
      </h3>
      <p className="text-xs text-slate-300 leading-relaxed">
        Langsung unduh tanpa login. Data di bawah{" "}
        <strong className="text-white">opsional</strong> jika Anda ingin tim{" "}
        <strong>CV MAHARANI</strong> menghubungi terkait undangan tender atau
        penawaran proyek.
      </p>

      {serverError && (
        <div className="p-2.5 rounded-lg bg-red-500/15 border border-red-400/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1">
          Nama Lengkap <span className="text-slate-500 font-normal">(opsional)</span>
        </label>
        <input
          type="text"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          placeholder="Nama PIC / Panitia Pengadaan"
          className={INPUT_CLS}
        />
        {errors.full_name && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.full_name}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1">
          Perusahaan / Instansi <span className="text-slate-500 font-normal">(opsional)</span>
        </label>
        <input
          type="text"
          value={form.company_name}
          onChange={(e) => setForm({ ...form, company_name: e.target.value })}
          placeholder="Nama PT / CV / Dinas"
          className={INPUT_CLS}
        />
        {errors.company_name && (
          <p className="text-[11px] text-rose-400 mt-1">{errors.company_name}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">
            Email <span className="text-slate-500 font-normal">(opsional)</span>
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="pic@instansi.id"
            className={INPUT_CLS}
          />
          {errors.email && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">
            No. WhatsApp <span className="text-slate-500 font-normal">(opsional)</span>
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="0812xxxxxxxx"
            className={INPUT_CLS}
          />
          {errors.phone && (
            <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-300 mb-1">
          Keperluan Dokumen
        </label>
        <select
          value={form.purpose}
          onChange={(e) =>
            setForm({
              ...form,
              purpose: e.target.value as typeof form.purpose,
            })
          }
          className={INPUT_CLS}
        >
          <option value="tender">Undangan / Seleksi Tender</option>
          <option value="vendor_list">Registrasi Vendor List</option>
          <option value="penawaran_langsung">Penunjukan / Penawaran Langsung</option>
          <option value="referensi">Referensi &amp; Studi Banding</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm transition-all cursor-pointer disabled:opacity-70 shadow-lg shadow-amber-500/20"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Membuat &amp; Mengunduh PDF...
          </>
        ) : (
          <>
            <FileDown className="w-4 h-4" />
            Unduh Company Profile PDF
          </>
        )}
      </button>

      {downloaded && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">File PDF berhasil diunduh!</p>
            <p className="text-emerald-200/90 mt-0.5">
              Anda juga bisa{" "}
              <Link
                href="/company-profile-pdf"
                className="underline font-semibold text-white"
              >
                membuka pratinjau visual A4
              </Link>
              .
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
