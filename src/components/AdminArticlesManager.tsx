"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { BlogPost } from "@/lib/types";

interface Props {
  onNotify: (type: "success" | "error", message: string) => void;
}

const EMPTY_FORM: Omit<BlogPost, "id"> = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  category: "Edukasi Konstruksi",
  author_name: "Tim Teknis CV MAHARANI",
  read_time_minutes: 5,
  image_url: "/images/proyek-kantor-puhpelem.jpg",
  published_at: new Date().toISOString().slice(0, 10),
};

function makeSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function AdminArticlesManager({ onNotify }: Props) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<BlogPost, "id">>(EMPTY_FORM);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/cms?section=blogPosts")
      .then((r) => r.json())
      .then((json) => {
        if (active && Array.isArray(json.data)) {
          setPosts(json.data);
        }
      })
      .catch(() => onNotify("error", "Gagal memuat daftar artikel."))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  async function persist(next: BlogPost[], msg: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "blogPosts", data: next }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify("error", json.error || "Gagal menyimpan artikel.");
        return false;
      }
      setPosts(next);
      onNotify("success", msg);
      return true;
    } catch {
      onNotify("error", "Terjadi kesalahan saat menyimpan artikel.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  function openAdd() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      published_at: new Date().toISOString().slice(0, 10),
    });
    setShowForm(true);
  }

  function openEdit(post: BlogPost) {
    setEditingId(post.id);
    setForm({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      author_name: post.author_name,
      read_time_minutes: post.read_time_minutes,
      image_url: post.image_url,
      published_at: post.published_at,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      onNotify("error", "Judul dan isi artikel wajib diisi.");
      return;
    }
    const slug = (form.slug.trim() || makeSlug(form.title)) || `artikel-${Date.now()}`;
    const payload: BlogPost = {
      id: editingId ?? `blog-${Date.now()}`,
      ...form,
      slug,
      title: form.title.trim(),
      excerpt:
        form.excerpt.trim() ||
        form.content.trim().slice(0, 150).replace(/\n+/g, " ") + "...",
      read_time_minutes: Math.max(1, Number(form.read_time_minutes) || 5),
      image_url: form.image_url.trim() || "/images/proyek-kantor-puhpelem.jpg",
    };

    const next = editingId
      ? posts.map((p) => (p.id === editingId ? payload : p))
      : [payload, ...posts];

    const ok = await persist(
      next,
      editingId ? "Artikel berhasil diperbarui." : "Artikel baru berhasil diterbitkan."
    );
    if (ok) {
      setShowForm(false);
      setEditingId(null);
    }
  }

  async function handleDelete(id: string) {
    const next = posts.filter((p) => p.id !== id);
    await persist(next, "Artikel berhasil dihapus.");
  }

  if (loading) {
    return (
      <div className="dark-glass rounded-2xl p-10 flex items-center justify-center gap-2 text-slate-400 text-sm">
        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
        Memuat artikel...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" />
            Kelola Artikel Edukasi ({posts.length})
          </h2>
          <p className="text-xs text-slate-400">
            Perubahan langsung tersimpan ke server dan tampil di halaman{" "}
            <Link href="/artikel" target="_blank" className="text-amber-400 hover:underline">
              /artikel
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Artikel
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="dark-glass rounded-2xl p-6 border border-amber-400/40 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-white">
              {editingId ? "Edit Artikel" : "Tambah Artikel Baru"}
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
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Judul Artikel *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title,
                    slug: editingId ? prev.slug : makeSlug(title),
                  }));
                }}
                placeholder="Misal: Panduan Memahami AHSP & RAB Konstruksi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Slug URL
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="panduan-memahami-ahsp-rab"
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Kategori
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Penulis
              </label>
              <input
                type="text"
                value={form.author_name}
                onChange={(e) =>
                  setForm({ ...form, author_name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Waktu Baca (mnt)
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.read_time_minutes}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      read_time_minutes: Number(e.target.value),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Tanggal Terbit
                </label>
                <input
                  type="date"
                  value={form.published_at}
                  onChange={(e) =>
                    setForm({ ...form, published_at: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                URL Gambar Sampul
              </label>
              <input
                type="text"
                value={form.image_url}
                onChange={(e) =>
                  setForm({ ...form, image_url: e.target.value })
                }
                placeholder="/images/proyek-kantor-puhpelem.jpg"
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Ringkasan Singkat
              </label>
              <textarea
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Isi Artikel *{" "}
                <span className="font-normal text-slate-500">
                  (pisahkan paragraf dengan Enter 2x)
                </span>
              </label>
              <textarea
                rows={8}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400 leading-relaxed"
              />
            </div>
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
              {editingId ? "Simpan Perubahan" : "Terbitkan Artikel"}
            </button>
          </div>
        </form>
      )}

      <div className="dark-glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-950/70 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Artikel</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Penulis</th>
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-navy-800/40">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.image_url}
                        alt={post.title}
                        className="w-14 h-10 rounded-lg object-cover border border-slate-700 shrink-0 bg-navy-950"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-white text-xs sm:text-sm line-clamp-1">
                          {post.title}
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono truncate">
                          /artikel/{post.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold">
                      {post.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-300">
                    {post.author_name}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-400 font-mono whitespace-nowrap">
                    {post.published_at}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/artikel/${post.slug}`}
                        target="_blank"
                        className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:border-amber-400 hover:text-amber-300"
                        title="Lihat Artikel"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEdit(post)}
                        className="p-2 rounded-lg border border-slate-700 text-slate-300 hover:border-amber-400 hover:text-amber-300 cursor-pointer"
                        title="Edit Artikel"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(post.id)}
                        disabled={saving}
                        className="p-2 rounded-lg border border-slate-700 text-rose-400 hover:border-rose-500/60 hover:bg-rose-500/10 cursor-pointer"
                        title="Hapus Artikel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-xs text-slate-500"
                  >
                    Belum ada artikel. Klik &ldquo;Tambah Artikel&rdquo; untuk
                    membuat artikel baru.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
