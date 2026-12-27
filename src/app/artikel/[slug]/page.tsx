import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, User } from "lucide-react";
import { getCmsData } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export default async function ArtikelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getCmsData().blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const paragraphs = post.content.split("\n\n");

  return (
    <div className="bg-navy-950 text-slate-100 min-h-screen py-12 blueprint-grid">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/artikel"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-amber-400 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Artikel
        </Link>

        <div className="dark-glass rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-[16/9] bg-navy-950 overflow-hidden">
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-10 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase">
              {post.category}
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pb-5 border-b border-slate-700/70">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                {post.author_name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {post.published_at}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {post.read_time_minutes} menit baca
              </span>
            </div>

            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-navy-950 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-base">
                  Butuh Konsultasi Langsung dengan Insinyur Kami?
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Jadwalkan survey lokasi dan penyusunan RAB awal gratis.
                </p>
              </div>
              <Link
                href="/rfq"
                className="shrink-0 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-xs"
              >
                Hubungi Estimator →
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
