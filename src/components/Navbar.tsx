"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  FileDown,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";
import type { CompanyInfo } from "@/lib/cms-store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/layanan", label: "Layanan" },
  { href: "/proyek", label: "Portofolio" },
  { href: "/kalkulator", label: "Kalkulator RAB" },
  { href: "/tender", label: "Tender & PDF" },
  { href: "/artikel", label: "Artikel" },
];

export function Navbar({
  companyInfo = COMPANY_INFO,
}: {
  companyInfo?: CompanyInfo;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/company-profile-pdf") return null;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled
            ? "bg-navy-900/95 backdrop-blur-md border-slate-800 shadow-lg"
            : "bg-navy-950/95 backdrop-blur-sm border-slate-800/80"
        )}
      >
      {/* Top legal utility bar */}
      <div className="hidden md:block bg-navy-950 border-b border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              SBU KBLI 41015–42201 Terverifikasi LPJK
            </span>
            <span>NIB: {companyInfo.nib}</span>
            <span>NPWP: {companyInfo.npwp}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{companyInfo.email}</span>
            <Link
              href="/admin"
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              Portal Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src="/images/logo-maharani.svg"
            alt="Logo CV MAHARANI"
            className="h-11 w-auto object-contain shrink-0"
          />
          <div className="flex flex-col justify-center leading-none">
            <p className="font-display font-extrabold text-white text-base tracking-tight group-hover:text-amber-400 transition-colors">
              CV <span className="text-amber-400">MAHARANI</span>
            </p>
            <p className="text-[10px] tracking-[0.14em] uppercase text-slate-400 mt-1">
              Civil &amp; Infrastructure
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "text-amber-400 bg-slate-800/70"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/tender"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-700 text-slate-200 hover:border-amber-400 hover:text-amber-400 text-xs font-semibold transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" />
            Unduh PDF
          </Link>
          <Link
            href="/rfq"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold shadow-md shadow-amber-500/20 transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Minta Penawaran
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-md text-slate-200 hover:bg-slate-800"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-navy-900 border-t border-slate-800 px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-3 py-2.5 rounded-md text-sm font-medium",
                pathname === item.href
                  ? "bg-slate-800 text-amber-400"
                  : "text-slate-200 hover:bg-slate-800/60"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="text-center px-3 py-2.5 rounded-md border border-slate-700 text-slate-200 text-xs font-semibold"
            >
              Portal Admin
            </Link>
            <Link
              href="/rfq"
              onClick={() => setOpen(false)}
              className="text-center px-3 py-2.5 rounded-md bg-amber-500 text-navy-950 text-xs font-bold"
            >
              Minta Penawaran
            </Link>
          </div>
        </div>
      )}
      {/* Fixed amber accent beam at bottom of navbar */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400" />
      </header>
      <div className="h-[68px] md:h-[100px] shrink-0" aria-hidden="true" />
    </>
  );
}
