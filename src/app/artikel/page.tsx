import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, User, Calendar } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artikel Edukasi Konstruksi & Tender",
  description:
    "Panduan praktis teknik sipil, cara membaca RAB, regulasi PHO/FHO, SMK3 PUPR, dan strategi renovasi industri.",
};

export default function ArtikelPage() {
  const BLOG_POSTS = getCmsData().blogPosts;
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen">
      <PageHeader
        kicker="Pusat Pengetahuan"
        title="Artikel Edukasi Konstruksi"
        description="Tulisan teknis dari tim insinyur, estimator, dan ahli K3 kami untuk membantu pemilik proyek mengambil keputusan konstruksi terbaik."
        breadcrumb="Artikel"
        stats={[
          { value: `${BLOG_POSTS.length}+`, label: "Panduan Teknis" },
          { value: "SNI", label: "Standar Terbaru" },
          { value: "AHSP", label: "Edukasi RAB" },
          { value: "SMK3", label: "Regulasi PUPR" },
        ]}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 blueprint-grid">
        {/* Featured Article */}
        {featured && (
          <Link
            href={`/artikel/${featured.slug}`}
            className="group dark-glass rounded-2xl overflow-hidden shadow-2xl hover:border-amber-400/70 transition-all grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-navy-950 overflow-hidden relative">
              <img
                src={featured.image_url}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-500 text-navy-950 text-[11px] font-extrabold uppercase tracking-wider shadow">
                Artikel Pilihan
              </span>
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-bold text-amber-400 uppercase tracking-wider">
                  {featured.category}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400 inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />{" "}
                  {featured.read_time_minutes} mnt baca
                </span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight group-hover:text-amber-400 transition-colors">
                {featured.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-700/70 text-xs">
                <div className="flex items-center gap-3 text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    {featured.author_name}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {featured.published_at}
                  </span>
                </div>
                <span className="font-bold text-amber-400 inline-flex items-center gap-1">
                  Baca Selengkapnya <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((post) => (
            <Link
              key={post.id}
              href={`/artikel/${post.slug}`}
              className="group dark-glass rounded-2xl overflow-hidden shadow-lg hover:border-amber-400/70 transition-all flex flex-col"
            >
              <div className="aspect-[16/10] bg-navy-950 overflow-hidden">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-bold text-amber-400 uppercase">
                    {post.category}
                  </span>
                  <span className="text-slate-400 inline-flex items-center gap-1">
                    <BookOpen className="w-3 h-3" /> {post.read_time_minutes}{" "}
                    mnt
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-lg leading-snug mb-2 group-hover:text-amber-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between text-xs pt-3 border-t border-slate-700/70">
                  <span className="text-slate-400">{post.author_name}</span>
                  <span className="font-bold text-amber-400 inline-flex items-center gap-1">
                    Baca <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
