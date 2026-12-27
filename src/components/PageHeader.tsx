import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface StatPill {
  value: string;
  label: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb: string;
  stats?: StatPill[];
  children?: React.ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumb,
  stats,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative bg-navy-950 text-white overflow-hidden border-b border-slate-800">
      {/* Subtle blueprint grid + glow */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-70" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 mb-5"
        >
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-amber-400 font-semibold">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-400 text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
              {kicker}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.1]">
              {title}
            </h1>
            <p className="text-slate-300 mt-4 text-sm sm:text-base leading-relaxed">
              {description}
            </p>
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>

          {stats && stats.length > 0 && (
            <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-80">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-xl bg-navy-900/90 border border-slate-700/80 backdrop-blur"
                >
                  <p className="font-display font-extrabold text-xl text-amber-400">
                    {s.value}
                  </p>
                  <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
