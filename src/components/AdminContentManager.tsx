"use client";

import { useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";

type ManageableSection =
  | "services"
  | "teamMembers"
  | "certifications"
  | "equipment"
  | "testimonials"
  | "companyInfo";

interface FieldDef {
  key: string;
  label: string;
  type?: "text" | "number" | "textarea" | "select" | "list" | "checkbox";
  options?: { value: string; label: string }[];
  fullWidth?: boolean;
}

interface SectionMeta {
  title: string;
  subtitle: string;
  primaryKey: string;
  secondaryKey: string;
  badgeKey?: string;
  fields: FieldDef[];
  defaults: Record<string, unknown>;
}

const SECTION_META: Record<ManageableSection, SectionMeta> = {
  services: {
    title: "Layanan Teknik Sipil",
    subtitle: "Kelola layanan konstruksi sesuai klasifikasi SBU KBLI.",
    primaryKey: "title",
    secondaryKey: "short_description",
    badgeKey: "sbu_code",
    defaults: {
      slug: "",
      title: "",
      category_code: "KBLI",
      sbu_code: "KBLI 41019",
      short_description: "",
      full_description: "",
      deliverables: [],
    },
    fields: [
      { key: "title", label: "Nama Layanan", fullWidth: true },
      { key: "sbu_code", label: "Kode SBU / KBLI" },
      { key: "category_code", label: "Kode Kategori" },
      { key: "slug", label: "Slug URL" },
      { key: "short_description", label: "Deskripsi Singkat", type: "textarea", fullWidth: true },
      { key: "full_description", label: "Deskripsi Lengkap", type: "textarea", fullWidth: true },
      { key: "deliverables", label: "Ruang Lingkup (1 per baris)", type: "list", fullWidth: true },
    ],
  },
  teamMembers: {
    title: "Tenaga Ahli & Personel",
    subtitle: "Kelola daftar tim, jabatan, status kepegawaian, dan pengalaman.",
    primaryKey: "full_name",
    secondaryKey: "position",
    badgeKey: "department",
    defaults: {
      full_name: "",
      position: "",
      department: "Pegawai Tetap",
      certification_type: "",
      certification_no: "Individu WNI · Status Tetap",
      experience_years: 5,
      specialization: "",
    },
    fields: [
      { key: "full_name", label: "Nama Lengkap" },
      { key: "position", label: "Jabatan" },
      { key: "department", label: "Departemen / Divisi" },
      { key: "experience_years", label: "Pengalaman (Tahun)", type: "number" },
      { key: "certification_type", label: "Keahlian / Sertifikasi" },
      { key: "certification_no", label: "Status / No. Sertifikat" },
      { key: "specialization", label: "Spesialisasi", type: "textarea", fullWidth: true },
    ],
  },
  certifications: {
    title: "Legalitas & SBU KBLI",
    subtitle: "Kelola dokumen legalitas perusahaan, SBU, dan referensi bank.",
    primaryKey: "name",
    secondaryKey: "certificate_number",
    badgeKey: "code",
    defaults: {
      code: "SBU KBLI",
      name: "",
      issuer: "LPJK – Kementerian PUPR / OSS RBA",
      certificate_number: "",
      valid_until: "Aktif · Terverifikasi",
      category: "sbu",
      is_verified: true,
    },
    fields: [
      { key: "code", label: "Kode (misal: SBU KBLI 42101)" },
      {
        key: "category",
        label: "Kategori",
        type: "select",
        options: [
          { value: "sbu", label: "SBU" },
          { value: "legalitas", label: "Legalitas" },
          { value: "k3", label: "K3" },
          { value: "bank", label: "Bank" },
          { value: "iso", label: "ISO" },
        ],
      },
      { key: "name", label: "Nama Sertifikat / Klasifikasi", fullWidth: true },
      { key: "certificate_number", label: "Nomor Sertifikat" },
      { key: "issuer", label: "Penerbit" },
      { key: "valid_until", label: "Status / Masa Berlaku" },
    ],
  },
  equipment: {
    title: "Daftar Peralatan",
    subtitle: "Kelola armada dan peralatan operasional milik perusahaan.",
    primaryKey: "name",
    secondaryKey: "brand",
    badgeKey: "ownership",
    defaults: {
      name: "",
      brand: "",
      category: "Alat Konstruksi",
      capacity: "",
      quantity: 1,
      condition: "Baik",
      ownership: "Milik Sendiri",
      year_acquired: 2019,
      image_url: "",
    },
    fields: [
      { key: "name", label: "Nama Peralatan" },
      { key: "brand", label: "Merk / Tipe" },
      { key: "category", label: "Kategori" },
      { key: "capacity", label: "Kapasitas" },
      { key: "quantity", label: "Jumlah (Unit)", type: "number" },
      { key: "year_acquired", label: "Tahun Pembuatan", type: "number" },
      { key: "condition", label: "Kondisi" },
      { key: "ownership", label: "Status Kepemilikan" },
      { key: "image_url", label: "URL Gambar", fullWidth: true },
    ],
  },
  testimonials: {
    title: "Testimoni Klien",
    subtitle: "Kelola ulasan klien asli yang tampil di website & PDF.",
    primaryKey: "client_name",
    secondaryKey: "company_name",
    badgeKey: "project_name",
    defaults: {
      client_name: "",
      client_role: "",
      company_name: "",
      project_name: "",
      work_type: "Gedung",
      project_year: String(new Date().getFullYear()),
      source_note: "",
      quote: "",
      rating: 5,
      is_verified: true,
    },
    fields: [
      { key: "client_name", label: "Nama Klien / Pemberi Ulasan" },
      { key: "client_role", label: "Jabatan" },
      { key: "company_name", label: "Instansi / Perusahaan" },
      { key: "project_name", label: "Nama Proyek" },
      {
        key: "work_type",
        label: "Jenis Pekerjaan",
        type: "select",
        options: [
          { value: "Gedung", label: "Gedung" },
          { value: "Jalan & Jembatan", label: "Jalan & Jembatan" },
          { value: "Irigasi & Drainase", label: "Irigasi & Drainase" },
          { value: "Trotoar / Renovasi", label: "Trotoar / Renovasi" },
        ],
      },
      { key: "project_year", label: "Tahun / Tanggal Proyek" },
      { key: "rating", label: "Rating (1–5)", type: "number" },
      {
        key: "source_note",
        label: "Sumber Ulasan (misal: WA Resmi / Surat Referensi)",
      },
      { key: "quote", label: "Kutipan Testimoni Asli", type: "textarea", fullWidth: true },
      {
        key: "is_verified",
        label: "Tandai sebagai ulasan terverifikasi dari klien asli",
        type: "checkbox",
        fullWidth: true,
      },
    ],
  },
  companyInfo: {
    title: "Info Perusahaan",
    subtitle: "Identitas resmi, kontak, alamat kantor, NIB, NPWP, dan tagline.",
    primaryKey: "name",
    secondaryKey: "address",
    defaults: {},
    fields: [
      { key: "name", label: "Nama Perusahaan" },
      { key: "shortName", label: "Nama Singkat" },
      { key: "directorName", label: "Nama Direktur" },
      { key: "foundedYear", label: "Tahun Berdiri", type: "number" },
      { key: "nib", label: "NIB" },
      { key: "npwp", label: "NPWP" },
      { key: "whatsappDisplay", label: "No. WA Tampil" },
      { key: "whatsapp", label: "No. WA (Format 628...)" },
      { key: "phone", label: "No. Telepon" },
      { key: "email", label: "Email Utama" },
      {
        key: "emails",
        label: "Semua Email Perusahaan (1 email per baris — bebas tambah/kurang)",
        type: "list",
        fullWidth: true,
      },
      { key: "website", label: "Website" },
      { key: "workingHours", label: "Jam Operasional" },
      { key: "bankReference", label: "Referensi Bank", fullWidth: true },
      { key: "tagline", label: "Tagline Utama", fullWidth: true },
      { key: "subTagline", label: "Sub-Tagline", fullWidth: true },
      { key: "address", label: "Alamat Kantor Pusat", type: "textarea", fullWidth: true },
      { key: "branchAddress", label: "Alamat Singkat / Perwakilan", type: "textarea", fullWidth: true },
      {
        key: "mapEmbedUrl",
        label: "Lokasi Peta (URL Embed Google Maps / Koordinat lat,lng / Tempel iframe)",
        type: "textarea",
        fullWidth: true,
      },
      {
        key: "mapLinkUrl",
        label: "Link Tombol Buka Google Maps",
        fullWidth: true,
      },
    ],
  },
};

interface Props {
  section: ManageableSection;
  onNotify: (type: "success" | "error", message: string) => void;
}

export function AdminContentManager({ section, onNotify }: Props) {
  const meta = SECTION_META[section];
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [info, setInfo] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});

  useEffect(() => {
    let active = true;
    setLoading(true);
    setShowForm(false);
    setEditingId(null);
    fetch(`/api/admin/cms?section=${section}`)
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (section === "companyInfo" && json.data && typeof json.data === "object") {
          setInfo(json.data as Record<string, unknown>);
        } else if (Array.isArray(json.data)) {
          setItems(json.data as Record<string, unknown>[]);
        }
      })
      .catch(() => onNotify("error", `Gagal memuat data ${meta.title}.`))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [section, meta.title, onNotify]);

  async function saveData(payload: unknown, msg: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data: payload }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify("error", json.error || "Gagal menyimpan perubahan.");
        return false;
      }
      if (section === "companyInfo") {
        setInfo(payload as Record<string, unknown>);
      } else {
        setItems(payload as Record<string, unknown>[]);
      }
      onNotify("success", msg);
      return true;
    } catch {
      onNotify("error", "Terjadi kesalahan saat menyimpan.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  function renderInput(field: FieldDef, state: Record<string, unknown>, setState: (s: Record<string, unknown>) => void) {
    const raw = state[field.key];
    if (field.type === "textarea") {
      return (
        <textarea
          rows={3}
          value={String(raw ?? "")}
          onChange={(e) => setState({ ...state, [field.key]: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
        />
      );
    }
    if (field.type === "list") {
      const textVal = Array.isArray(raw) ? raw.join("\n") : String(raw ?? "");
      return (
        <textarea
          rows={4}
          value={textVal}
          onChange={(e) =>
            setState({
              ...state,
              [field.key]: e.target.value
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean),
            })
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
        />
      );
    }
    if (field.type === "checkbox") {
      return (
        <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={Boolean(raw)}
            onChange={(e) =>
              setState({ ...state, [field.key]: e.target.checked })
            }
            className="rounded border-slate-600 accent-amber-500"
          />
          {field.label}
        </label>
      );
    }
    if (field.type === "select" && field.options) {
      return (
        <select
          value={String(raw ?? field.options[0]?.value ?? "")}
          onChange={(e) => setState({ ...state, [field.key]: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
        >
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
    }
    return (
      <input
        type={field.type === "number" ? "number" : "text"}
        value={String(raw ?? "")}
        onChange={(e) =>
          setState({
            ...state,
            [field.key]:
              field.type === "number" ? Number(e.target.value) : e.target.value,
          })
        }
        className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
      />
    );
  }

  if (loading) {
    return (
      <div className="dark-glass rounded-2xl p-10 flex items-center justify-center gap-2 text-slate-400 text-sm">
        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
        Memuat {meta.title}...
      </div>
    );
  }

  // Single-object editor for Info Perusahaan
  if (section === "companyInfo") {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void saveData(info, "Informasi perusahaan berhasil disimpan.");
        }}
        className="dark-glass rounded-2xl p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg text-white">
              {meta.title}
            </h2>
            <p className="text-xs text-slate-400">{meta.subtitle}</p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-navy-950 font-bold text-xs cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Simpan Info Perusahaan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {meta.fields.map((f) => (
            <div key={f.key} className={f.fullWidth ? "md:col-span-2" : ""}>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {f.label}
              </label>
              {renderInput(f, info, setInfo)}
            </div>
          ))}
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-lg text-white">
            {meta.title} ({items.length})
          </h2>
          <p className="text-xs text-slate-400">{meta.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm({ ...meta.defaults });
            setShowForm(true);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Data
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const record: Record<string, unknown> = {
              id: editingId ?? `${section}-${Date.now()}`,
              ...form,
            };
            const next = editingId
              ? items.map((it) => (it.id === editingId ? record : it))
              : [record, ...items];
            const ok = await saveData(
              next,
              editingId
                ? `${meta.title} berhasil diperbarui.`
                : `Data ${meta.title} berhasil ditambahkan.`
            );
            if (ok) {
              setShowForm(false);
              setEditingId(null);
            }
          }}
          className="dark-glass rounded-2xl p-6 border border-amber-400/40 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-white">
              {editingId ? `Edit ${meta.title}` : `Tambah ${meta.title}`}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meta.fields.map((f) => (
              <div key={f.key} className={f.fullWidth ? "md:col-span-2" : ""}>
                {f.type !== "checkbox" && (
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {f.label}
                  </label>
                )}
                {renderInput(f, form, setForm)}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-navy-800 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-navy-950 font-bold text-xs cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              Simpan
            </button>
          </div>
        </form>
      )}

      <div className="dark-glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-950/70 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Item</th>
                {meta.badgeKey && <th className="py-3.5 px-4">Info</th>}
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {items.map((it) => {
                const id = String(it.id ?? "");
                return (
                  <tr key={id} className="hover:bg-navy-800/40">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-white text-xs sm:text-sm">
                        {String(it[meta.primaryKey] ?? "-")}
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {String(it[meta.secondaryKey] ?? "")}
                      </p>
                    </td>
                    {meta.badgeKey && (
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold">
                          {String(it[meta.badgeKey] ?? "-")}
                        </span>
                      </td>
                    )}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(id);
                            setForm({ ...it });
                            setShowForm(true);
                          }}
                          className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:border-amber-400 hover:text-amber-300 cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = items.filter((x) => x.id !== id);
                            void saveData(next, `Data ${meta.title} dihapus.`);
                          }}
                          disabled={saving}
                          className="p-2 rounded-lg border border-slate-700 text-rose-400 hover:border-rose-500/60 hover:bg-rose-500/10 cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
