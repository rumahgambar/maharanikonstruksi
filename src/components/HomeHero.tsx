"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  FileCheck2,
  HardHat,
  FileDown,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { COMPANY_INFO, HERO_STATS } from "@/lib/data";
import type { CompanyInfo } from "@/lib/cms-store";

export function HomeHero({
  companyInfo = COMPANY_INFO,
}: {
  companyInfo?: CompanyInfo;
}) {
  const LEGAL_BADGES = [
    { icon: FileCheck2, label: "6 SBU KBLI Aktif" },
    { icon: ShieldCheck, label: `NIB: ${companyInfo.nib}` },
    { icon: Award, label: "Terdaftar LPJK / OSS" },
    { icon: HardHat, label: "Ahli Muda K3" },
  ];

  const waHref = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    `Halo Tim ${companyInfo.name}, saya ingin konsultasi cepat terkait rencana proyek / undangan tender.`
  )}`;

  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      {/* Background image + blueprint overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-construction.jpg"
          alt="Proyek Gedung Modern CV MAHARANI"
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/20" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-400 text-xs font-bold uppercase tracking-wider mb-6"
          >
            <Award className="w-3.5 h-3.5" />
            Jasa Konstruksi Sipil &amp; Infrastruktur — Wonogiri, Jawa Tengah
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white"
          >
            Bangun Infrastruktur{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500">
              Presisi, Kokoh &amp; Terukur
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
          >
            {companyInfo.name} melayani pekerjaan gedung, jalan &amp; jembatan,
            jaringan irigasi, dan drainase sesuai klasifikasi{" "}
            <strong className="text-white">SBU KBLI</strong> dengan acuan mutu{" "}
            <strong className="text-white">SNI</strong>, tenaga kerja
            bersertifikat, dan komitmen keselamatan kerja{" "}
            <strong className="text-white">(K3)</strong>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Konsultasi Cepat via WA
            </a>
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm backdrop-blur transition-all"
            >
              Ajukan RFQ / Survey Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tender"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-amber-400 hover:text-amber-300 font-semibold text-sm transition-colors"
            >
              <FileDown className="w-4 h-4" />
              Company Profile PDF
            </Link>
          </motion.div>

          {/* Legal Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-2.5"
          >
            {LEGAL_BADGES.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-900/90 border border-slate-700/80 text-xs font-semibold text-slate-200 backdrop-blur"
                >
                  <Icon className="w-3.5 h-3.5 text-amber-400" />
                  {b.label}
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {HERO_STATS.map((s) => (
            <div
              key={s.label}
              className="p-5 rounded-2xl bg-navy-900/80 border border-slate-700/70 backdrop-blur-md"
            >
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-amber-400">
                {s.value}
              </p>
              <p className="text-sm font-bold text-white mt-1">{s.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
