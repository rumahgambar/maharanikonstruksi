"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Database,
  FileDown,
  Inbox,
  Plus,
  Trash2,
  Download,
  CheckCircle2,
  ArrowLeft,
  ImagePlus,
  Loader2,
  AlertCircle,
  Pencil,
  X,
  LogOut,
} from "lucide-react";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminRabSettings } from "@/components/AdminRabSettings";
import { AdminArticlesManager } from "@/components/AdminArticlesManager";
import { AdminContentManager } from "@/components/AdminContentManager";
import {
  INITIAL_PDF_LEADS_DEMO,
  INITIAL_RFQ_DEMO,
  PROJECTS,
} from "@/lib/data";
import type { PdfLead, Project, ProjectCategory, RfqInquiry } from "@/lib/types";
import { CATEGORY_LABELS, formatRupiahShort } from "@/lib/utils";

type Tab =
  | "projects"
  | "articles"
  | "services"
  | "teamMembers"
  | "certifications"
  | "equipment"
  | "testimonials"
  | "companyInfo"
  | "rab"
  | "rfq"
  | "leads";

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("projects");
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [rfqs, setRfqs] = useState<RfqInquiry[]>(INITIAL_RFQ_DEMO);
  const [leads] = useState<PdfLead[]>(INITIAL_PDF_LEADS_DEMO);

  useEffect(() => {
    fetch("/api/admin/auth/session")
      .then((r) => r.json())
      .then((json) => {
        if (json.authenticated && json.email) {
          setAdminEmail(json.email);
        }
      })
      .catch(() => undefined)
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!adminEmail) return;
    fetch("/api/admin/cms?section=projects")
      .then((r) => r.json())
      .then((json) => {
        if (Array.isArray(json.data) && json.data.length > 0) {
          setProjects(json.data);
        }
      })
      .catch(() => undefined);
  }, [adminEmail]);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setAdminEmail(null);
  }

  async function persistProjects(next: Project[]) {
    setProjects(next);
    await fetch("/api/admin/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section: "projects", data: next }),
    }).catch(() => undefined);
  }

  // Upload photo state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetProjectId, setTargetProjectId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Add / Edit project form state
  const [showAdd, setShowAdd] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [newProj, setNewProj] = useState({
    title: "",
    category: "gedung" as ProjectCategory,
    client_name: "",
    location: "",
    year: 2026,
    contract_value: 500000000,
    contract_number: "",
    contract_date: "",
    scale_label: "",
    status: "selesai" as Project["status"],
    duration_months: 4,
    summary: "",
    is_featured: false,
  });

  function openEditProject(p: Project) {
    setEditingProjectId(p.id);
    setNewProj({
      title: p.title,
      category: p.category,
      client_name: p.client_name,
      location: p.location,
      year: p.year,
      contract_value: p.contract_value,
      contract_number: p.contract_number ?? "",
      contract_date: p.contract_date ?? "",
      scale_label: p.scale_label,
      status: p.status,
      duration_months: p.duration_months,
      summary: p.summary,
      is_featured: p.is_featured,
    });
    setShowAdd(true);
  }

  function resetProjectForm() {
    setShowAdd(false);
    setEditingProjectId(null);
    setNewProj({
      title: "",
      category: "gedung",
      client_name: "",
      location: "",
      year: 2026,
      contract_value: 500000000,
      contract_number: "",
      contract_date: "",
      scale_label: "",
      status: "selesai",
      duration_months: 4,
      summary: "",
      is_featured: false,
    });
  }

  const showNotice = useCallback(
    (type: "success" | "error", message: string) => {
      setToast({ type, message });
      setTimeout(() => setToast(null), 4000);
    },
    []
  );

  function openPhotoPicker(projectId: string) {
    setTargetProjectId(projectId);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !targetProjectId) return;

    setUploadingId(targetProjectId);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("projectId", targetProjectId);

      const res = await fetch("/api/admin/upload-project-image", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        showNotice("error", json.error || "Gagal mengganti foto proyek.");
        return;
      }

      const next = projects.map((p) =>
        p.id === targetProjectId ? { ...p, image_url: json.url } : p
      );
      void persistProjects(next);
      showNotice(
        "success",
        `Foto proyek berhasil diperbarui (${json.filename}).`
      );
    } catch {
      showNotice("error", "Terjadi kesalahan saat mengunggah foto.");
    } finally {
      setUploadingId(null);
      setTargetProjectId(null);
    }
  }

  function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    if (!newProj.title.trim()) return;

    if (editingProjectId) {
      const next = projects.map((p) =>
        p.id === editingProjectId
          ? {
              ...p,
              title: newProj.title.trim(),
              category: newProj.category,
              client_name: newProj.client_name || p.client_name,
              location: newProj.location || p.location,
              year: Number(newProj.year) || p.year,
              contract_value: Number(newProj.contract_value) || 0,
              contract_number: newProj.contract_number || undefined,
              contract_date: newProj.contract_date || undefined,
              scale_label: newProj.scale_label || p.scale_label,
              status: newProj.status,
              duration_months: Number(newProj.duration_months) || 1,
              summary: newProj.summary,
              is_featured: newProj.is_featured,
            }
          : p
      );
      void persistProjects(next);
      resetProjectForm();
      showNotice("success", "Data proyek berhasil diperbarui.");
      return;
    }

    const item: Project = {
      id: `proj-${Date.now()}`,
      slug: newProj.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newProj.title.trim(),
      category: newProj.category,
      client_name: newProj.client_name || "Pemerintah Kabupaten Wonogiri",
      location: newProj.location || "Kab. Wonogiri, Jawa Tengah",
      year: Number(newProj.year) || 2026,
      contract_value: Number(newProj.contract_value) || 0,
      contract_number: newProj.contract_number || undefined,
      contract_date: newProj.contract_date || undefined,
      scale_label: newProj.scale_label || "Skala Daerah",
      status: newProj.status,
      summary:
        newProj.summary || "Proyek ditambahkan melalui Panel Admin CV MAHARANI.",
      specs: [{ label: "Standar Mutu", value: "SNI & SMK3 PUPR" }],
      image_url:
        newProj.category === "jalan_jembatan"
          ? "/images/proyek-jalan-puhpelem.jpg"
          : newProj.category === "infrastruktur"
          ? "/images/proyek-irigasi-warung.jpg"
          : newProj.category === "renovasi"
          ? "/images/proyek-trotoir-puhpelem.jpg"
          : "/images/proyek-kantor-puhpelem.jpg",
      duration_months: Number(newProj.duration_months) || 4,
      is_featured: newProj.is_featured,
    };
    void persistProjects([item, ...projects]);
    resetProjectForm();
    showNotice("success", "Proyek baru berhasil ditambahkan.");
  }

  function handleDeleteProject(id: string) {
    void persistProjects(projects.filter((p) => p.id !== id));
    showNotice("success", "Proyek berhasil dihapus dari daftar.");
  }

  function handleUpdateRfqStatus(id: string, status: RfqInquiry["status"]) {
    setRfqs(rfqs.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  function exportCsv(filename: string, rows: Record<string, unknown>[]) {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        headers
          .map((h) => `"${String(row[h] ?? "").replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center text-slate-400 text-sm gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
        Memeriksa sesi admin...
      </div>
    );
  }

  if (!adminEmail) {
    return <AdminLoginForm onSuccess={(email) => setAdminEmail(email)} />;
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 py-10 blueprint-grid">
      {/* Hidden global file picker for changing any project photo */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Toast notification */}
        {toast && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 shadow-xl ${
              toast.type === "success"
                ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                : "bg-rose-500/15 border-rose-400/40 text-rose-300"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        {/* Header */}
        <div className="dark-glass rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Website Publik
            </Link>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Panel Admin &amp; Portal CRUD Tender
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Kelola portofolio, ganti foto proyek, permintaan penawaran (RFQ),
              dan lead unduhan Company Profile PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold">
              <Database className="w-4 h-4" />
              {adminEmail}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-slate-700 hover:border-rose-500/60 hover:text-rose-300 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="dark-glass rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Total Proyek
              </p>
              <p className="font-display font-extrabold text-3xl text-white mt-1">
                {projects.length}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="dark-glass rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                RFQ Masuk
              </p>
              <p className="font-display font-extrabold text-3xl text-white mt-1">
                {rfqs.length}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
          </div>
          <div className="dark-glass rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Unduhan PDF
              </p>
              <p className="font-display font-extrabold text-3xl text-white mt-1">
                {leads.length}
              </p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center">
              <FileDown className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "projects" as Tab, label: "Proyek" },
              { id: "articles" as Tab, label: "Artikel" },
              { id: "services" as Tab, label: "Layanan" },
              { id: "teamMembers" as Tab, label: "Tenaga Ahli" },
              { id: "certifications" as Tab, label: "Legalitas & SBU" },
              { id: "equipment" as Tab, label: "Peralatan" },
              { id: "testimonials" as Tab, label: "Testimoni" },
              { id: "companyInfo" as Tab, label: "Info Perusahaan" },
              { id: "rab" as Tab, label: "Pengaturan RAB" },
              { id: "rfq" as Tab, label: "Inbox RFQ" },
              { id: "leads" as Tab, label: "Lead PDF" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                  tab === t.id
                    ? "bg-amber-500 text-navy-950"
                    : "bg-navy-900 text-slate-300 border border-slate-700 hover:border-amber-400"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "projects" && (
            <button
              type="button"
              onClick={() => setShowAdd(!showAdd)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Tambah Proyek
            </button>
          )}
          {tab === "rfq" && (
            <button
              type="button"
              onClick={() =>
                exportCsv(
                  "rfq-inquiries.csv",
                  rfqs as unknown as Record<string, unknown>[]
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 border border-slate-700 text-slate-200 hover:border-amber-400 font-bold text-xs cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          )}
          {tab === "leads" && (
            <button
              type="button"
              onClick={() =>
                exportCsv(
                  "pdf-leads.csv",
                  leads as unknown as Record<string, unknown>[]
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 border border-slate-700 text-slate-200 hover:border-amber-400 font-bold text-xs cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          )}
        </div>

        {/* Add / Edit Project Form */}
        {tab === "projects" && showAdd && (
          <form
            onSubmit={handleAddProject}
            className="dark-glass rounded-2xl border border-amber-400/40 p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-white">
                {editingProjectId ? "Edit Proyek" : "Tambah Proyek Baru"}
              </h3>
              <button
                type="button"
                onClick={resetProjectForm}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Tutup form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2 lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Judul Proyek *
                </label>
                <input
                  required
                  placeholder="Nama Proyek"
                  value={newProj.title}
                  onChange={(e) =>
                    setNewProj({ ...newProj, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Kategori
                </label>
                <select
                  value={newProj.category}
                  onChange={(e) =>
                    setNewProj({
                      ...newProj,
                      category: e.target.value as ProjectCategory,
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm"
                >
                  <option value="gedung">Gedung</option>
                  <option value="jalan_jembatan">Jalan &amp; Jembatan</option>
                  <option value="infrastruktur">Infrastruktur</option>
                  <option value="renovasi">Renovasi</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Nama Klien / Instansi
                </label>
                <input
                  placeholder="Nama Klien"
                  value={newProj.client_name}
                  onChange={(e) =>
                    setNewProj({ ...newProj, client_name: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Lokasi
                </label>
                <input
                  placeholder="Lokasi"
                  value={newProj.location}
                  onChange={(e) =>
                    setNewProj({ ...newProj, location: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Skala Proyek
                </label>
                <input
                  placeholder="Contoh: Jalan Lingkar · TA 2026"
                  value={newProj.scale_label}
                  onChange={(e) =>
                    setNewProj({ ...newProj, scale_label: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  No. Kontrak
                </label>
                <input
                  placeholder="Contoh: 620/3671.1/X/2016"
                  value={newProj.contract_number}
                  onChange={(e) =>
                    setNewProj({ ...newProj, contract_number: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Tanggal Kontrak
                </label>
                <input
                  placeholder="Contoh: 25 Oktober 2016"
                  value={newProj.contract_date}
                  onChange={(e) =>
                    setNewProj({ ...newProj, contract_date: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Nilai Kontrak (Rp)
                </label>
                <input
                  type="number"
                  value={newProj.contract_value}
                  onChange={(e) =>
                    setNewProj({
                      ...newProj,
                      contract_value: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Tahun
                </label>
                <input
                  type="number"
                  value={newProj.year}
                  onChange={(e) =>
                    setNewProj({ ...newProj, year: Number(e.target.value) })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Durasi (Bulan)
                </label>
                <input
                  type="number"
                  min={1}
                  value={newProj.duration_months}
                  onChange={(e) =>
                    setNewProj({
                      ...newProj,
                      duration_months: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Status
                </label>
                <select
                  value={newProj.status}
                  onChange={(e) =>
                    setNewProj({
                      ...newProj,
                      status: e.target.value as Project["status"],
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm"
                >
                  <option value="selesai">Selesai</option>
                  <option value="berjalan">Berjalan</option>
                  <option value="tender">Tender</option>
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Ringkasan Pekerjaan
                </label>
                <textarea
                  rows={2}
                  value={newProj.summary}
                  onChange={(e) =>
                    setNewProj({ ...newProj, summary: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-navy-950 text-white placeholder:text-slate-500 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newProj.is_featured}
                  onChange={(e) =>
                    setNewProj({ ...newProj, is_featured: e.target.checked })
                  }
                  className="rounded border-slate-600 accent-amber-500"
                />
                Tampilkan sebagai proyek unggulan
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetProjectForm}
                  className="rounded-lg border border-slate-700 text-slate-300 hover:bg-navy-800 font-semibold text-xs px-4 py-2 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs px-5 py-2 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {editingProjectId ? "Simpan Perubahan" : "Simpan Proyek"}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Projects Table with Photo Thumbnail & Replace Button */}
        {tab === "projects" && (
          <div className="dark-glass rounded-2xl overflow-x-auto shadow-2xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-950 text-amber-400 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Foto</th>
                  <th className="px-5 py-3.5">Judul Proyek</th>
                  <th className="px-5 py-3.5">Kategori</th>
                  <th className="px-5 py-3.5">Nilai</th>
                  <th className="px-5 py-3.5">Tahun</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-navy-900/60">
                    <td className="px-5 py-3.5">
                      <div className="w-20 h-14 rounded-lg overflow-hidden border border-slate-700 bg-navy-950 shrink-0">
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-white text-xs sm:text-sm line-clamp-2 max-w-xs">
                        {p.title}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                        {p.contract_number || p.client_name}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-amber-400 whitespace-nowrap">
                      {CATEGORY_LABELS[p.category]}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-white text-xs whitespace-nowrap">
                      {formatRupiahShort(p.contract_value)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400">
                      {p.year}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={uploadingId === p.id}
                          onClick={() => openPhotoPicker(p.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-navy-950 border border-amber-400/35 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {uploadingId === p.id ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              Mengunggah...
                            </>
                          ) : (
                            <>
                              <ImagePlus className="w-3.5 h-3.5" />
                              Ganti Foto
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProject(p)}
                          className="p-1.5 text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 rounded-lg border border-slate-700 cursor-pointer"
                          aria-label="Edit proyek"
                          title="Edit Proyek"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(p.id)}
                          className="p-1.5 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
                          aria-label="Hapus proyek"
                          title="Hapus Proyek"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "rfq" && (
          <div className="dark-glass rounded-2xl overflow-x-auto shadow-2xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-950 text-amber-400 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Ref</th>
                  <th className="px-5 py-3.5">Pengirim</th>
                  <th className="px-5 py-3.5">Kategori</th>
                  <th className="px-5 py-3.5">Budget</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {rfqs.map((r) => (
                  <tr key={r.id} className="hover:bg-navy-900/60">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-amber-400">
                      {r.reference_code}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-white text-xs">
                        {r.full_name}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {r.company_name} · {r.phone}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-300">
                      {CATEGORY_LABELS[r.project_category]}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-white">
                      {r.estimated_budget}
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        value={r.status}
                        onChange={(e) =>
                          handleUpdateRfqStatus(
                            r.id,
                            e.target.value as RfqInquiry["status"]
                          )
                        }
                        className="rounded-md border border-slate-700 bg-navy-950 text-white px-2 py-1 text-xs font-semibold"
                      >
                        <option value="baru">Baru</option>
                        <option value="direview">Direview</option>
                        <option value="penawaran_dikirim">
                          Penawaran Dikirim
                        </option>
                        <option value="menang">Menang Tender</option>
                        <option value="ditutup">Ditutup</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "leads" && (
          <div className="dark-glass rounded-2xl overflow-x-auto shadow-2xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-950 text-amber-400 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Nama PIC</th>
                  <th className="px-5 py-3.5">Perusahaan</th>
                  <th className="px-5 py-3.5">Kontak</th>
                  <th className="px-5 py-3.5">Keperluan</th>
                  <th className="px-5 py-3.5">Tanggal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-navy-900/60">
                    <td className="px-5 py-3.5 font-bold text-white text-xs">
                      {l.full_name}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-300">
                      {l.company_name}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400">
                      {l.email} · {l.phone}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold uppercase text-amber-400">
                      {l.purpose.replace("_", " ")}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400">
                      {new Date(l.downloaded_at).toLocaleDateString("id-ID")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "articles" && <AdminArticlesManager onNotify={showNotice} />}
        {(tab === "services" ||
          tab === "teamMembers" ||
          tab === "certifications" ||
          tab === "equipment" ||
          tab === "testimonials" ||
          tab === "companyInfo") && (
          <AdminContentManager section={tab} onNotify={showNotice} />
        )}
        {tab === "rab" && <AdminRabSettings onNotify={showNotice} />}

        <div className="p-4 rounded-xl dark-glass text-xs text-slate-400">
          <strong className="text-slate-200">Catatan Upload Foto:</strong>{" "}
          Foto yang Anda unggah melalui tombol{" "}
          <span className="text-amber-400 font-semibold">Ganti Foto</span>{" "}
          disimpan otomatis di{" "}
          <code className="font-mono bg-navy-950 px-1.5 py-0.5 rounded text-slate-300">
            public/images/uploads/
          </code>{" "}
          (maks. 5 MB, format JPG/PNG/WEBP). Untuk penyimpanan permanen lintas
          server saat produksi, sambungkan bucket{" "}
          <code className="font-mono bg-navy-950 px-1.5 py-0.5 rounded text-slate-300">
            project-images
          </code>{" "}
          pada Supabase Storage.
        </div>
      </div>
    </div>
  );
}
