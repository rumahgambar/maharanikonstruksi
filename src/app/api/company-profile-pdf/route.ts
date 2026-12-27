import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";
import sharp from "sharp";
import { getCmsData } from "@/lib/cms-store";
import {
  computeCmsHash,
  readCachedPdf,
  writeCachedPdf,
} from "@/lib/pdf-cache";
import {
  COMPANY_INFO as DEFAULT_COMPANY_INFO,
  ORG_STRUCTURE,
  PROJECT_WORKFLOW_STEPS,
} from "@/lib/data";
import { CATEGORY_LABELS, formatRupiah, formatRupiahShort } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ============================================================================
// ARCHITECTURAL MONOGRAPH PALETTE (Website-Matched, Print-Grade Precision)
// ============================================================================
const NAVY_950: [number, number, number] = [6, 11, 20];     // #060B14
const NAVY_900: [number, number, number] = [11, 18, 32];    // #0B1220
const NAVY_800: [number, number, number] = [17, 28, 50];    // #111C32
const NAVY_700: [number, number, number] = [30, 46, 74];    // #1E2E4A
const AMBER_500: [number, number, number] = [245, 158, 11]; // #F59E0B
const AMBER_400: [number, number, number] = [251, 191, 36]; // #FBBF24
const AMBER_700: [number, number, number] = [180, 83, 9];   // #B45309
const EMERALD: [number, number, number] = [5, 150, 105];    // #059669
const EMERALD_BG: [number, number, number] = [209, 250, 229];
const SLATE_900: [number, number, number] = [15, 23, 42];   // #0F172A
const SLATE_700: [number, number, number] = [51, 65, 85];   // #334155
const SLATE_500: [number, number, number] = [100, 116, 139];// #64748B
const SLATE_300: [number, number, number] = [203, 213, 225];// #CBD5E1
const SLATE_200: [number, number, number] = [226, 232, 240];// #E2E8F0
const SLATE_100: [number, number, number] = [241, 245, 249];// #F1F5F9
const PAPER: [number, number, number] = [250, 251, 253];    // #FAFBFD
const CORAL: [number, number, number] = [247, 51, 80];      // #F73350 Logo Pink
const WHITE: [number, number, number] = [255, 255, 255];

const ML = 16;                // Left margin
const MR = 16;                // Right margin
const CW = 210 - ML - MR;     // 178mm content width
const TOTAL_PAGES = 12;

async function loadJpg(
  relPath: string,
  maxWidth = 1280,
  quality = 75
): Promise<string | null> {
  try {
    const abs = path.join(process.cwd(), "public", relPath);
    if (!fs.existsSync(abs)) return null;
    const optimized = await sharp(abs)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
    return `data:image/jpeg;base64,${optimized.toString("base64")}`;
  } catch {
    return null;
  }
}

async function loadPngData(
  relPath: string,
  maxWidth = 280
): Promise<{ dataUrl: string; w: number; h: number } | null> {
  try {
    const cleanRel = relPath.replace(/^\//, "");
    const abs = path.join(process.cwd(), "public", cleanRel);
    if (!fs.existsSync(abs)) return null;
    const { data, info } = await sharp(abs)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true, quality: 82 })
      .toBuffer({ resolveWithObject: true });
    return {
      dataUrl: `data:image/png;base64,${data.toString("base64")}`,
      w: info.width,
      h: info.height,
    };
  } catch {
    return null;
  }
}

/** Draws CV. Maharani's real transparent logo PNG (with vector fallback) */
function drawLogoMark(
  doc: jsPDF,
  cx: number,
  cy: number,
  r: number,
  logoPng?: { dataUrl: string; w: number; h: number } | null
) {
  if (logoPng) {
    const h = r * 2.15;
    const w = (h * logoPng.w) / logoPng.h;
    doc.addImage(logoPng.dataUrl, "PNG", cx - w / 2, cy - h / 2, w, h, undefined, "FAST");
    return;
  }
  doc.setDrawColor(...CORAL);
  doc.setLineWidth(r * 0.14);
  doc.circle(cx, cy, r, "S");
  doc.setLineWidth(r * 0.085);
  doc.ellipse(cx - r * 0.06, cy + r * 0.08, r * 1.18, r * 0.4, "S");
  doc.setFillColor(...CORAL);
  doc.circle(cx - r * 0.36, cy + r * 0.42, r * 0.14, "F");
  doc.circle(cx + r * 0.07, cy + r * 0.46, r * 0.11, "F");
  doc.circle(cx + r * 0.46, cy + r * 0.32, r * 0.085, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(r * 1.02);
  doc.setTextColor(...CORAL);
  doc.text("mh", cx, cy + r * 0.06, { align: "center", baseline: "middle" });
}

/** Ultra-fine blueprint background grid for dark cover/closing panels */
function drawDarkGrid(
  doc: jsPDF,
  x0: number,
  y0: number,
  w: number,
  h: number,
  step = 12
) {
  doc.setDrawColor(23, 36, 62);
  doc.setLineWidth(0.14);
  for (let x = x0; x <= x0 + w; x += step) doc.line(x, y0, x, y0 + h);
  for (let y = y0; y <= y0 + h; y += step) doc.line(x0, y, x0 + w, y);
}

/** Precision architectural crosshair tick */
function drawTick(
  doc: jsPDF,
  x: number,
  y: number,
  size = 2.8,
  color: [number, number, number] = SLATE_300
) {
  doc.setDrawColor(...color);
  doc.setLineWidth(0.25);
  doc.line(x - size, y, x + size, y);
  doc.line(x, y - size, x, y + size);
}

/** Consistent subtle shadow card */
function drawCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 2.5,
  fill: [number, number, number] = WHITE,
  border: [number, number, number] = SLATE_200
) {
  doc.setFillColor(...SLATE_200);
  doc.roundedRect(x + 0.8, y + 0.9, w, h, r, r, "F");
  doc.setFillColor(...fill);
  doc.setDrawColor(...border);
  doc.setLineWidth(0.28);
  doc.roundedRect(x, y, w, h, r, r, "FD");
}

/** Running architectural header, side index rail, and footer */
function drawPageFrame(
  doc: jsPDF,
  pageNum: number,
  chapterNum: string,
  chapterLabel: string,
  frameCompany: { name: string; nib: string } = DEFAULT_COMPANY_INFO
) {
  // Paper tint
  doc.setFillColor(...PAPER);
  doc.rect(0, 0, 210, 297, "F");

  // Crisp top dual-tone rule
  doc.setFillColor(...NAVY_900);
  doc.rect(0, 0, 210, 3.2, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(0, 0, 56, 3.2, "F");

  // Right-edge chapter progress tab
  const tabY = 26 + (pageNum - 2) * 23;
  doc.setFillColor(...AMBER_500);
  doc.rect(207.2, tabY, 2.8, 18, "F");

  // Running Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.6);
  doc.setTextColor(...NAVY_900);
  doc.text(frameCompany.name.toUpperCase(), ML, 12.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.4);
  doc.setTextColor(...SLATE_500);
  doc.text(`${chapterNum}  ·  ${chapterLabel.toUpperCase()}`, 210 - MR, 12.5, {
    align: "right",
  });

  doc.setDrawColor(...SLATE_200);
  doc.setLineWidth(0.28);
  doc.line(ML, 15.5, 210 - MR, 15.5);

  // Subtle registration ticks
  drawTick(doc, ML, 276, 1.8, SLATE_300);
  drawTick(doc, 210 - MR, 276, 1.8, SLATE_300);

  // Running Footer
  doc.setDrawColor(...SLATE_200);
  doc.setLineWidth(0.28);
  doc.line(ML, 281, 210 - MR, 281);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.4);
  doc.setTextColor(...SLATE_500);
  doc.text(
    `COMPANY PROFILE & PRAKUALIFIKASI TENDER 2026   ·   NIB ${frameCompany.nib}`,
    ML,
    287
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(...NAVY_900);
  doc.text(
    `${String(pageNum).padStart(2, "0")} / ${TOTAL_PAGES}`,
    210 - MR,
    287,
    { align: "right" }
  );
}

/** Editorial chapter title with oversized ghost numeral & precision amber rule */
function drawChapterHeader(
  doc: jsPDF,
  chapterNum: string,
  kicker: string,
  title: string,
  subtitle: string
) {
  // Oversized ghost numeral (subtle slate-100)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(44);
  doc.setTextColor(232, 237, 244);
  doc.text(chapterNum, 210 - MR, 38, { align: "right" });

  // Small amber kicker chip
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 24.5, 10, 1.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...AMBER_700);
  doc.text(kicker.toUpperCase(), ML + 13, 25.8);

  // Bold navy main title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...NAVY_900);
  doc.text(title, ML, 36.5);

  // Crisp subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  doc.setTextColor(...SLATE_500);
  doc.text(doc.splitTextToSize(subtitle, CW - 28), ML, 43.5);

  // Hairline closing divider with small amber accent square
  doc.setDrawColor(...SLATE_200);
  doc.setLineWidth(0.35);
  doc.line(ML, 51, 210 - MR, 51);
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 50.3, 18, 1.4, "F");
}

function getInitials(name: string) {
  return name
    .replace(/Ir\.|M\.T\.|S\.T\.|M\.M\.|A\.Md\.T\./g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const isInline = searchParams.get("inline") === "1";
  const forceRefresh = searchParams.get("refresh") === "1";
  const cmsHash = computeCmsHash();
  const etag = `"${cmsHash}"`;
  const disposition = isInline
    ? 'inline; filename="CV-Maharani-Konstruksi-Company-Profile-2026.pdf"'
    : 'attachment; filename="CV-Maharani-Konstruksi-Company-Profile-2026.pdf"';

  if (!forceRefresh && req.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  }

  if (!forceRefresh) {
    const cached = readCachedPdf(cmsHash);
    if (cached) {
      return new NextResponse(new Uint8Array(cached), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": disposition,
          ETag: etag,
          "Cache-Control": "public, max-age=0, must-revalidate",
          "X-PDF-Cache": "HIT",
        },
      });
    }
  }

  const {
    companyInfo: COMPANY_INFO,
    projects: PROJECTS,
    services: SERVICES,
    teamMembers: TEAM_MEMBERS,
    certifications: CERTIFICATIONS,
    equipment: EQUIPMENT_LIST,
  } = getCmsData();

  const totalProjectsValue = PROJECTS.reduce(
    (sum, p) => sum + (p.contract_value || 0),
    0
  );
  const totalValueLabel = (totalProjectsValue / 1_000_000_000)
    .toFixed(2)
    .replace(".", ",");
  const sbuCount =
    CERTIFICATIONS.filter((c) => c.category === "sbu").length ||
    CERTIFICATIONS.length;
  const HERO_STATS = [
    { value: `${PROJECTS.length}`, label: "Proyek Selesai", detail: "Data Kontrak Resmi" },
    { value: `Rp ${totalValueLabel} M`, label: "Nilai Portofolio", detail: "Akumulasi Kontrak" },
    { value: `${sbuCount}`, label: "SBU KBLI Aktif", detail: "Terverifikasi LPJK" },
    { value: "100%", label: "Penyelesaian PHO", detail: "Sesuai Kontrak" },
  ];

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const [logoPng, heroImg, kantorImg, gedungImg] = await Promise.all([
    loadPngData("images/logo-maharani.png", 360),
    loadJpg("images/hero-construction.jpg", 1280, 74),
    loadJpg("images/kantor-maharani.jpg", 1280, 76),
    loadJpg("images/proyek-kantor-puhpelem.jpg", 900, 74),
  ]);

  // High-resolution scannable QR code synced dynamically with Admin Info Perusahaan
  const rawWebsite = (COMPANY_INFO.website || "https://maharanikonstruksi.web.id").trim();
  const WEBSITE_QR_URL = /^https?:\/\//i.test(rawWebsite)
    ? rawWebsite
    : `https://${rawWebsite}`;
  const WEBSITE_DISPLAY = WEBSITE_QR_URL.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  const qrDataUrl = await QRCode.toDataURL(WEBSITE_QR_URL, {
    width: 480,
    margin: 1,
    color: { dark: "#0B1220", light: "#FFFFFF" },
    errorCorrectionLevel: "M",
  });

  // =========================================================================
  // PAGE 1 — FRONT COVER (Architectural Full-Bleed Dark Navy + Diagonal Accent)
  // =========================================================================
  doc.setFillColor(...NAVY_950);
  doc.rect(0, 0, 210, 297, "F");
  drawDarkGrid(doc, 0, 0, 210, 297, 14);

  // Upper dramatic full-width hero photography with crisp border
  if (heroImg) {
    doc.addImage(heroImg, "JPEG", 0, 0, 210, 152, undefined, "FAST");
    // Dark top vignette strip for masthead readability
    doc.saveGraphicsState();
    doc.setGState(doc.GState({ opacity: 0.72 }));
    doc.setFillColor(...NAVY_950);
    doc.rect(0, 0, 210, 32, "F");
    doc.restoreGraphicsState();
  }

  // Diagonal architectural cut separating photo from lower navy monograph block
  doc.setFillColor(...AMBER_500);
  doc.triangle(0, 134, 210, 152, 0, 156, "F");
  doc.setFillColor(...NAVY_950);
  doc.triangle(0, 138.5, 210, 154, 0, 178, "F");
  doc.rect(0, 152, 210, 145, "F");
  drawDarkGrid(doc, 0, 154, 210, 143, 14);

  // Top amber accent hairline
  doc.setFillColor(...AMBER_500);
  doc.rect(0, 0, 210, 3.8, "F");

  // Masthead brand pill with real CV. Maharani pink globe emblem
  doc.setFillColor(...WHITE);
  doc.roundedRect(ML, 11, 56, 15, 2, 2, "F");
  drawLogoMark(doc, ML + 9, 18.5, 5.2, logoPng);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(...NAVY_900);
  doc.text("CV. MAHARANI", ML + 17, 17.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(5);
  doc.setTextColor(...SLATE_500);
  doc.text("CIVIL & INFRASTRUCTURE", ML + 17, 21.8);

  // Top-right edition tag
  doc.setDrawColor(...AMBER_400);
  doc.setLineWidth(0.45);
  doc.roundedRect(160, 13, 34, 9.5, 1.5, 1.5, "S");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...AMBER_400);
  doc.text("EDISI 2026", 177, 17.9, { align: "center", baseline: "middle" });

  // Oversized ghost watermark "2026"
  doc.saveGraphicsState();
  doc.setGState(doc.GState({ opacity: 0.06 }));
  doc.setFont("helvetica", "bold");
  doc.setFontSize(88);
  doc.setTextColor(...WHITE);
  doc.text("2026", 204, 250, { align: "right" });
  doc.restoreGraphicsState();

  // Cover title typography
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 168, 14, 1.4, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...AMBER_400);
  doc.text("COMPANY PROFILE & DOKUMEN PRAKUALIFIKASI TENDER", ML + 18, 169.3);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(34);
  doc.setTextColor(...WHITE);
  doc.text("Membangun", ML, 188);
  doc.text("Infrastruktur", ML, 202);
  doc.setTextColor(...AMBER_400);
  doc.text("Presisi & Kokoh.", ML, 216);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.4);
  doc.setTextColor(203, 213, 225);
  doc.text(
    doc.splitTextToSize(
      "Solusi konstruksi sipil terpadu untuk gedung, jalan & jembatan, serta jaringan irigasi dan drainase berstandar mutu SNI dengan penerapan K3 sesuai Permen PUPR.",
      126
    ),
    ML,
    228
  );

  // QR Code Card on Front Cover -> dynamic website URL
  const qrCardW = 40;
  const qrCardH = 48;
  const qrCardX = 210 - MR - qrCardW;
  const qrCardY = 186;
  doc.setFillColor(...WHITE);
  doc.roundedRect(qrCardX, qrCardY, qrCardW, qrCardH, 2.5, 2.5, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(qrCardX, qrCardY, qrCardW, 2.2, "F");

  doc.addImage(qrDataUrl, "PNG", qrCardX + 4, qrCardY + 5, 32, 32, undefined, "FAST");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.4);
  doc.setTextColor(...NAVY_900);
  doc.text("SCAN WEBSITE RESMI", qrCardX + qrCardW / 2, qrCardY + 41, {
    align: "center",
  });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(4.9);
  doc.setTextColor(...AMBER_700);
  doc.text(WEBSITE_DISPLAY, qrCardX + qrCardW / 2, qrCardY + 44.8, {
    align: "center",
  });

  // 4 Mini dark KPI blocks along cover foot
  HERO_STATS.forEach((s, i) => {
    const x = ML + i * 45.2;
    const y = 248;
    doc.setFillColor(...NAVY_800);
    doc.setDrawColor(...NAVY_700);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, 42, 20, 1.8, 1.8, "FD");
    doc.setFillColor(...AMBER_500);
    doc.rect(x, y, 42, 1.4, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(...AMBER_400);
    doc.text(s.value, x + 4, y + 9.2);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.2);
    doc.setTextColor(...WHITE);
    doc.text(s.label.toUpperCase(), x + 4, y + 14.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(5.4);
    doc.setTextColor(148, 163, 184);
    doc.text(s.detail, x + 4, y + 17.8);
  });

  // Legal strip
  doc.setDrawColor(45, 62, 92);
  doc.setLineWidth(0.28);
  doc.line(ML, 277, 210 - MR, 277);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `NIB ${COMPANY_INFO.nib}   ·   NPWP ${COMPANY_INFO.npwp}   ·   ${sbuCount} SBU KBLI (41015–42201)`,
    ML,
    284
  );
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...AMBER_400);
  doc.text(COMPANY_INFO.website.replace("https://", ""), 210 - MR, 284, {
    align: "right",
  });

  // =========================================================================
  // PAGE 2 — DAFTAR ISI (Architectural Contents Page)
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 2, "00", "Daftar Isi", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "00",
    "Navigasi Dokumen",
    "Daftar Isi",
    "Panduan terstruktur seluruh bagian dokumen prakualifikasi tender & profil CV Maharani Konstruksi."
  );

  const toc = [
    ["01", "Ringkasan Eksekutif & Sambutan Direktur", "03", 0.92],
    ["02", "Identitas, Visi, Misi & Tonggak Sejarah", "04", 0.8],
    ["03", "Legalitas & 6 SBU KBLI Resmi", "05", 0.96],
    ["04", "Struktur Organisasi & Tenaga Ahli", "06", 0.86],
    ["05", "Layanan Inti Teknik Sipil (KBLI)", "07", 0.9],
    ["06", "Sistem Kerja, Proporsi Biaya & K3", "08", 0.88],
    ["07", "Showcase Proyek Unggulan", "09", 1.0],
    ["08", "Rekapitulasi Pengalaman Kontrak", "10", 0.84],
    ["09", "Daftar Peralatan", "11", 0.92],
    ["10", "Kontak Resmi & Penutup", "12", 0.78],
  ] as const;

  toc.forEach(([num, label, pg, bar], idx) => {
    const y = 65 + idx * 17;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...AMBER_500);
    doc.text(num, ML, y);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY_900);
    doc.text(label, ML + 14, y);

    // Dotted leader effect via clean subtle progress track
    doc.setFillColor(...SLATE_100);
    doc.rect(ML + 14, y + 3.2, 134, 1.4, "F");
    doc.setFillColor(...NAVY_800);
    doc.rect(ML + 14, y + 3.2, 134 * bar, 1.4, "F");
    doc.setFillColor(...AMBER_500);
    doc.rect(ML + 14, y + 3.2, 18, 1.4, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY_900);
    doc.text(pg, 210 - MR, y, { align: "right" });

    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.22);
    doc.line(ML, y + 8.5, 210 - MR, y + 8.5);
  });

  // Formal Verification Note Box
  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, 244, CW, 27, 2.5, 2.5, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 244, 3.5, 27, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(...AMBER_400);
  doc.text("CATATAN VERIFIKASI PRAKUALIFIKASI", ML + 9, 253);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.setTextColor(226, 232, 240);
  doc.text(
    doc.splitTextToSize(
      "Seluruh dokumen izin usaha, SBU LPJK, sertifikat tenaga ahli, bukti laporan keuangan, dan referensi bank asli tersedia untuk ditunjukkan pada tahap verifikasi panitia pengadaan.",
      CW - 16
    ),
    ML + 9,
    259.5
  );

  // =========================================================================
  // PAGE 3 — RINGKASAN EKSEKUTIF & SAMBUTAN DIREKTUR
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 3, "01", "Ringkasan Eksekutif", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "01",
    "Kata Pengantar",
    "Ringkasan Eksekutif",
    "Komitmen presisi rekayasa, tata kelola biaya transparan, dan kepatuhan keselamatan kerja."
  );

  // Executive Summary banner photo + caption (exact natural 1654x951 ratio)
  if (kantorImg) {
    const imgW = CW;
    const imgH = (CW * 951) / 1654; // ~102.34mm — zero distortion
    doc.addImage(kantorImg, "JPEG", ML, 55, imgW, imgH, undefined, "FAST");
    doc.setFillColor(...NAVY_900);
    doc.rect(ML, 55 + imgH - 8.5, 68, 8.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.1);
    doc.setTextColor(...AMBER_400);
    doc.text("KANTOR CV MAHARANI  ·  PUHPELEM, WONOGIRI", ML + 4, 55 + imgH - 3.3);
  }

  // Two-column balanced editorial prose
  const colW = (CW - 10) / 2;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  doc.setTextColor(...SLATE_700);
  doc.text(
    doc.splitTextToSize(
      `Didirikan pada tahun ${COMPANY_INFO.foundedYear}, kami membangun reputasi melalui eksekusi teknik sipil yang presisi, ketepatan waktu serah terima (PHO 100%), serta penerapan mutu Standar Nasional Indonesia (SNI).`,
      colW
    ),
    ML,
    166
  );
  doc.text(
    doc.splitTextToSize(
      `Dengan dukungan ${sbuCount} klasifikasi SBU KBLI resmi LPJK Kementerian PUPR serta kepemilikan armada peralatan kerja, kami telah menyelesaikan ${PROJECTS.length} paket kontrak resmi di Kabupaten Wonogiri dengan total nilai Rp ${totalValueLabel} Miliar.\n\nKami menjunjung tinggi transparansi RAB berbasis AHSP, jadwal Kurva-S digital, serta pelaporan berkala yang akuntabel dari tahap survey hingga masa pemeliharaan berakhir.`,
      colW
    ),
    ML + colW + 10,
    166
  );

  // Signature strip
  drawCard(doc, ML, 204, CW, 21, 2.5, SLATE_100, SLATE_200);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(...SLATE_700);
  doc.text("“Kepercayaan pemilik proyek adalah fondasi terkuat setiap struktur yang kami bangun.”", ML + 6, 214.5, { baseline: "middle" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY_900);
  doc.text(COMPANY_INFO.directorName, 210 - MR - 6, 211.8, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor(...SLATE_500);
  doc.text(`Direktur · ${COMPANY_INFO.name}`, 210 - MR - 6, 217, { align: "right" });

  // 4 Precision KPI Tiles
  HERO_STATS.forEach((s, i) => {
    const x = ML + i * 45.2;
    drawCard(doc, x, 234, 42, 34, 2.5, WHITE, SLATE_200);
    doc.setFillColor(...AMBER_500);
    doc.rect(x, 234, 42, 2.4, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14.5);
    doc.setTextColor(...NAVY_900);
    doc.text(s.value, x + 21, 248, { align: "center" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.1);
    doc.setTextColor(...AMBER_700);
    doc.text(s.label, x + 21, 255.5, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(...SLATE_500);
    doc.text(s.detail, x + 21, 261.5, { align: "center" });
  });

  // =========================================================================
  // PAGE 4 — IDENTITAS, VISI, MISI & SEJARAH
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 4, "02", "Identitas & Sejarah", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "02",
    "Identitas Perusahaan",
    "Visi, Misi & Sejarah",
    "Nilai inti perusahaan serta tonggak pertumbuhan strategis sejak tahun 2015 hingga 2026."
  );

  // Dark Navy Vision Banner
  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, 59, CW, 36, 3, 3, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 59, 4, 36, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...AMBER_400);
  doc.text("VISI PERUSAHAAN", ML + 11, 69.5);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...WHITE);
  doc.text(
    doc.splitTextToSize(
      "Menjadi perusahaan jasa konstruksi sipil dan infrastruktur yang mengutamakan ketepatan spesifikasi teknis, jadwal pelaksanaan terukur, mutu berstandar SNI, dan penerapan keselamatan kerja (K3).",
      CW - 20
    ),
    ML + 11,
    77.5
  );

  // 2x2 Mission Grid
  const missions = [
    ["01", "Mutu Standar SNI", "Pengendalian kualitas (QC/QA) ketat dengan uji laboratorium beton, baja & tanah."],
    ["02", "Keselamatan Kerja (K3)", "Penerapan Rencana Keselamatan Konstruksi (RKK) di seluruh area proyek."],
    ["03", "Transparansi Biaya", "RAB presisi berbasis AHSP terbaru, jadwal Kurva-S & laporan progres berkala."],
    ["04", "SDM Tersertifikasi", "Pengembangan insinyur dan pelaksana lapangan bersertifikat SKA/SKT secara konsisten."],
  ];
  missions.forEach(([num, t, d], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = ML + col * 91;
    const y = 104 + row * 29;
    drawCard(doc, x, y, 87, 24, 2.5, WHITE, SLATE_200);
    doc.setFillColor(...NAVY_900);
    doc.roundedRect(x + 4, y + 5, 11, 14, 1.8, 1.8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...AMBER_400);
    doc.text(num, x + 9.5, y + 12.2, { align: "center", baseline: "middle" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(...NAVY_900);
    doc.text(t, x + 19, y + 9);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(...SLATE_500);
    doc.text(doc.splitTextToSize(d, 63), x + 19, y + 14.2);
  });

  // Stepped Timeline (2012 -> 2026)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY_900);
  doc.text("TONGGAK PERJALANAN & PERTUMBUHAN", ML, 174);
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 176.2, 18, 1.2, "F");

  const timeline = [
    ["2015", "Awal Pendirian", "Didirikan di Kec. Puhpelem, Kab. Wonogiri, Jawa Tengah di bidang jasa konstruksi sipil."],
    ["2016", "Proyek Kec. Puhpelem", "Menyelesaikan Jalan Lingkar, Trotoir Depan Kecamatan & Gedung Kantor Kec. Puhpelem."],
    ["2021", "Irigasi DAK Jatisrono", "Melaksanakan Rehabilitasi Jaringan DI. Warung Ds. Tanggulangin Kec. Jatisrono."],
    ["2023", "Dinas PU Kab. Wonogiri", "Pemeliharaan Belanja Jaringan Irigasi DI Kebonagung Tahun Anggaran 2023."],
    ["2026", "Legalitas & Digitalisasi", `${sbuCount} SBU KBLI aktif, 23 unit alat milik sendiri & portal digital ${WEBSITE_DISPLAY}.`],
  ];
  timeline.forEach(([yr, ttl, dsc], i) => {
    const y = 184 + i * 16.5;
    drawCard(doc, ML, y, CW, 13.5, 2, WHITE, SLATE_200);
    doc.setFillColor(...NAVY_900);
    doc.roundedRect(ML, y, 22, 13.5, 2, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...AMBER_400);
    doc.text(yr, ML + 11, y + 6.9, { align: "center", baseline: "middle" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.4);
    doc.setTextColor(...NAVY_900);
    doc.text(ttl, ML + 28, y + 5.2, { baseline: "middle" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.3);
    doc.setTextColor(...SLATE_500);
    doc.text(dsc, ML + 28, y + 9.8, { baseline: "middle" });
  });

  // =========================================================================
  // PAGE 5 — LEGALITAS, SERTIFIKASI & REFERENSI BANK
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 5, "03", "Legalitas & Sertifikasi", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "03",
    "Kepatuhan Tender",
    "Legalitas & Sertifikasi",
    "Seluruh perizinan usaha, SBU LPJK, sertifikasi ISO, dan referensi bank dalam status aktif & terverifikasi."
  );

  CERTIFICATIONS.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const w = 87;
    const h = 50;
    const x = ML + col * 91;
    const y = 60 + row * 57;

    drawCard(doc, x, y, w, h, 2.5, WHITE, SLATE_200);
    doc.setFillColor(...NAVY_900);
    doc.rect(x, y, w, 2.6, "F");
    doc.setFillColor(...AMBER_500);
    doc.rect(x, y, 28, 2.6, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(...AMBER_700);
    doc.text(c.code, x + 5.5, y + 11.5);

    doc.setFillColor(...EMERALD_BG);
    doc.roundedRect(x + w - 24, y + 7.2, 18.5, 6, 3, 3, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.6);
    doc.setTextColor(...EMERALD);
    doc.text("AKTIF", x + w - 14.75, y + 10.3, { align: "center", baseline: "middle" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY_900);
    doc.text(doc.splitTextToSize(c.name, w - 11), x + 5.5, y + 20.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(...SLATE_500);
    doc.text(c.issuer, x + 5.5, y + 32.5);

    doc.setFillColor(...SLATE_100);
    doc.roundedRect(x + 5.5, y + 37.5, w - 11, 8, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(...NAVY_900);
    doc.text(`No: ${c.certificate_number}`, x + 8, y + 41.7, { baseline: "middle" });
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...EMERALD);
    doc.text(c.valid_until.slice(0, 14), x + w - 8, y + 41.7, {
      align: "right",
      baseline: "middle",
    });
  });

  // Formal Administrative Data Strip
  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, 234, CW, 36, 3, 3, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 234, 4, 36, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.setTextColor(...AMBER_400);
  doc.text("RINGKASAN ADMINISTRASI BADAN USAHA", ML + 10, 244);

  const adminInfo = [
    ["Nama Perusahaan", COMPANY_INFO.name],
    ["NIB / OSS RBA", COMPANY_INFO.nib],
    ["NPWP / Status Fiskal", `${COMPANY_INFO.npwp} (PKP Aktif & KSWP Valid)`],
    ["Bank Referensi", COMPANY_INFO.bankReference],
  ];
  adminInfo.forEach(([k, v], i) => {
    const y = 251 + i * 5.2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...WHITE);
    doc.text(k, ML + 10, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(203, 213, 225);
    doc.text(`:   ${v}`, ML + 46, y);
  });

  // =========================================================================
  // PAGE 6 — STRUKTUR ORGANISASI & TENAGA AHLI (SKA / SKT)
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 6, "04", "Tenaga Ahli SKA/SKT", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "04",
    "Sumber Daya Manusia",
    "Tenaga Ahli Bersertifikat",
    "Jajaran pimpinan, insinyur struktur, estimator, dan ahli K3 yang terdaftar resmi di LPJK Kementerian PUPR."
  );

  // Classic Corporate Org Chart (matches reference layout)
  // Row 0: Komisaris (center top)
  const komW = 46;
  const komH = 10.5;
  const komX = 105 - komW / 2;
  const komY = 57;
  if (ORG_STRUCTURE.commissioner) {
    doc.setFillColor(...NAVY_800);
    doc.setDrawColor(56, 189, 248); // sky-400
    doc.setLineWidth(0.45);
    doc.roundedRect(komX, komY, komW, komH, 1.5, 1.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5);
    doc.setTextColor(125, 211, 252);
    doc.text(ORG_STRUCTURE.commissioner.role.toUpperCase(), 105, komY + 3.8, {
      align: "center",
      baseline: "middle",
    });
    doc.setFontSize(7.2);
    doc.setTextColor(...WHITE);
    doc.text(ORG_STRUCTURE.commissioner.name ?? "-", 105, komY + 7.7, {
      align: "center",
      baseline: "middle",
    });
    doc.setDrawColor(56, 189, 248);
    doc.setLineWidth(0.35);
    doc.line(105, komY + komH, 105, 70.5);
  }

  // Row 1: Direktur (center) + Staff boxes branching to the RIGHT
  const dirW = 50;
  const dirH = 11.5;
  const dirX = 105 - dirW / 2;
  const dirY = 70.5;
  doc.setFillColor(...NAVY_900);
  doc.setDrawColor(...AMBER_500);
  doc.setLineWidth(0.5);
  doc.roundedRect(dirX, dirY, dirW, dirH, 1.5, 1.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.4);
  doc.setTextColor(...AMBER_400);
  doc.text("DIREKTUR", 105, dirY + 4.1, { align: "center", baseline: "middle" });
  doc.setFontSize(7.6);
  doc.setTextColor(...WHITE);
  doc.text(ORG_STRUCTURE.director.name ?? "-", 105, dirY + 8.3, {
    align: "center",
    baseline: "middle",
  });

  // Sideways staff branch to the right of Direktur
  const staffDiv = ORG_STRUCTURE.divisions.find((d) => d.id === "admin-keuangan");
  const staffMembers = staffDiv?.members ?? [];
  const staffBusY = dirY + 5.7;
  const staffW = 28;
  const staffGap = 3;
  const staffStartX = dirX + dirW + 4;
  doc.setDrawColor(...SLATE_500);
  doc.setLineWidth(0.3);
  doc.line(dirX + dirW, staffBusY, staffStartX + staffW + staffGap + staffW / 2, staffBusY);
  staffMembers.forEach((st, sIdx) => {
    const sx = staffStartX + sIdx * (staffW + staffGap);
    const scx = sx + staffW / 2;
    doc.line(scx, staffBusY, scx, staffBusY + 3);
    doc.setFillColor(...SLATE_100);
    doc.setDrawColor(...SLATE_300);
    doc.roundedRect(sx, staffBusY + 3, staffW, 8.5, 1, 1, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(4.4);
    doc.setTextColor(...NAVY_900);
    doc.text(doc.splitTextToSize(st.role, staffW - 2).slice(0, 1), scx, staffBusY + 5.8, {
      align: "center",
      baseline: "middle",
    });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(4.3);
    doc.setTextColor(...NAVY_900);
    doc.text(st.name ?? "Menyusul", scx, staffBusY + 9.2, {
      align: "center",
      baseline: "middle",
    });
  });

  // Main trunk down to 3 Core Divisions
  const coreDivs = ORG_STRUCTURE.divisions.filter((d) => d.id !== "admin-keuangan");
  const divWeights = coreDivs.map((d) => d.members.length);
  const pdfDivUnits = coreDivs.map((d) => ({
    title: `Divisi ${d.title}`,
    units: d.members.filter((m) => m.role !== "Logistik & Peralatan").map((m) => ({
      role: m.role
        .replace(/^Ahli Muda Bidang Keahlian /, "Bid. ")
        .replace(/^Ahli Muda /, "Bid. ")
        .replace(/^Pelaksana Pemeliharaan /, "Bid. ")
        .replace(/^Pelaksana /, "Bid. ")
        .replace(/^Estimator & Perencanaan Tender$/, "Bid. Estimasi & Tender"),
      name: m.name,
    })),
  }));

  const totalUnits = pdfDivUnits.reduce((acc, d) => acc + d.units.length, 0);
  const unitGap = 1.8;
  const unitW = (CW - unitGap * (totalUnits - 1)) / totalUnits;
  const divBusY = 88.5;
  const divBoxY = 92;
  const divBoxH = 8.2;
  const unitBusY = 104;
  const unitBoxY = 107.2;
  const unitBoxH = 11.5;

  doc.setDrawColor(...AMBER_500);
  doc.setLineWidth(0.4);
  doc.line(105, dirY + dirH, 105, divBusY);

  let uCursor = 0;
  const divCenters: number[] = [];
  const unitCenters: number[] = [];

  pdfDivUnits.forEach((div) => {
    const startX = ML + uCursor * (unitW + unitGap);
    const spanW = div.units.length * unitW + (div.units.length - 1) * unitGap;
    const dcx = startX + spanW / 2;
    divCenters.push(dcx);

    // Division Box
    doc.setDrawColor(...AMBER_500);
    doc.setLineWidth(0.4);
    doc.line(dcx, divBusY, dcx, divBoxY);
    doc.setFillColor(...NAVY_900);
    doc.roundedRect(startX, divBoxY, spanW, divBoxH, 1.2, 1.2, "F");
    doc.setFillColor(...AMBER_500);
    doc.rect(startX, divBoxY, spanW, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(4.9);
    doc.setTextColor(...AMBER_400);
    doc.text(div.title, dcx, divBoxY + 5, {
      align: "center",
      baseline: "middle",
    });

    // Stem down to Bidang bus
    doc.setDrawColor(...AMBER_500);
    doc.setLineWidth(0.35);
    doc.line(dcx, divBoxY + divBoxH, dcx, unitBusY);

    const localCenters: number[] = [];
    div.units.forEach((u, ui) => {
      const ux = ML + (uCursor + ui) * (unitW + unitGap);
      const ucx = ux + unitW / 2;
      localCenters.push(ucx);
      unitCenters.push(ucx);
      const filled = Boolean(u.name);

      doc.setDrawColor(...AMBER_500);
      doc.setLineWidth(0.3);
      doc.line(ucx, unitBusY, ucx, unitBoxY);

      if (filled) {
        doc.setFillColor(...WHITE);
        doc.setDrawColor(...AMBER_500);
      } else {
        doc.setFillColor(...SLATE_100);
        doc.setDrawColor(...SLATE_300);
      }
      doc.roundedRect(ux, unitBoxY, unitW, unitBoxH, 1, 1, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(4);
      doc.setTextColor(...(filled ? AMBER_700 : SLATE_500));
      doc.text(doc.splitTextToSize(u.role, unitW - 1.8).slice(0, 2), ucx, unitBoxY + 3.6, {
        align: "center",
        baseline: "middle",
      });
      doc.setFont("helvetica", filled ? "bold" : "italic");
      doc.setFontSize(4.4);
      doc.setTextColor(...(filled ? NAVY_900 : SLATE_500));
      doc.text(doc.splitTextToSize(u.name ?? "Menyusul", unitW - 1.8).slice(0, 2), ucx, unitBoxY + 8.7, {
        align: "center",
        baseline: "middle",
      });

      // Stem down to bottom collector bar
      doc.setDrawColor(...SLATE_300);
      doc.setLineWidth(0.3);
      doc.line(ucx, unitBoxY + unitBoxH, ucx, unitBoxY + unitBoxH + 3.5);
    });

    if (localCenters.length > 1) {
      doc.setDrawColor(...AMBER_500);
      doc.setLineWidth(0.3);
      doc.line(localCenters[0], unitBusY, localCenters[localCenters.length - 1], unitBusY);
    }

    uCursor += div.units.length;
  });

  // Division horizontal bus
  if (divCenters.length > 1) {
    doc.setDrawColor(...AMBER_500);
    doc.setLineWidth(0.4);
    doc.line(divCenters[0], divBusY, divCenters[divCenters.length - 1], divBusY);
  }

  // Bottom collector bar & summary box
  const colBusY = unitBoxY + unitBoxH + 3.5;
  doc.setDrawColor(...SLATE_300);
  doc.setLineWidth(0.3);
  doc.line(unitCenters[0], colBusY, unitCenters[unitCenters.length - 1], colBusY);
  doc.line(105, colBusY, 105, colBusY + 3.2);
  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, colBusY + 3.2, CW, 7.5, 1.2, 1.2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.2);
  doc.setTextColor(...WHITE);
  doc.text(
    "Staf Pendukung Operasional, Logistik & Operator Peralatan (23 Unit Milik Sendiri), Mandor & Pekerja Lapangan",
    105,
    colBusY + 7,
    { align: "center", baseline: "middle" }
  );
  void divWeights;

  // 2x3 Detailed Engineer Cards with Experience Progress Bar
  TEAM_MEMBERS.forEach((tm, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const w = 87;
    const h = 40;
    const x = ML + col * 91;
    const y = 139 + row * 44.5;

    drawCard(doc, x, y, w, h, 2.5, WHITE, SLATE_200);

    // Avatar monogram circle
    doc.setFillColor(...AMBER_500);
    doc.circle(x + 12, y + 12.5, 7.6, "F");
    doc.setFillColor(...NAVY_900);
    doc.circle(x + 12, y + 12.5, 6.4, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.4);
    doc.setTextColor(...AMBER_400);
    doc.text(getInitials(tm.full_name), x + 12, y + 12.7, {
      align: "center",
      baseline: "middle",
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.4);
    doc.setTextColor(...AMBER_700);
    doc.text(tm.department.toUpperCase(), x + 23.5, y + 8.6);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY_900);
    doc.text(tm.full_name, x + 23.5, y + 13.8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...SLATE_500);
    doc.text(
      doc.splitTextToSize(tm.position, w - 27).slice(0, 1),
      x + 23.5,
      y + 18.6
    );

    doc.setDrawColor(...SLATE_200);
    doc.line(x + 5.5, y + 23.2, x + w - 5.5, y + 23.2);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.4);
    doc.setTextColor(...NAVY_900);
    doc.text(tm.certification_type, x + 5.5, y + 28);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(...SLATE_500);
    doc.text(tm.certification_no, x + 5.5, y + 32.5);

    // Experience bar
    const expRatio = Math.min(1, tm.experience_years / 20);
    doc.setFillColor(...SLATE_100);
    doc.rect(x + 5.5, y + 36.2, 52, 2, "F");
    doc.setFillColor(...AMBER_500);
    doc.rect(x + 5.5, y + 36.2, 52 * expRatio, 2, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.1);
    doc.setTextColor(...NAVY_900);
    doc.text(`${tm.experience_years} Thn Exp`, x + w - 5.5, y + 37.2, {
      align: "right",
      baseline: "middle",
    });
  });

  // =========================================================================
  // PAGE 7 — LAYANAN INTI TEKNIK SIPIL & KLASIFIKASI SBU
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 7, "05", "Layanan Teknik Sipil", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "05",
    "Kapabilitas Teknis",
    "Layanan & Klasifikasi SBU",
    "Lingkup pekerjaan terpadu dari perencanaan teknis (DED), konstruksi fisik, hingga manajemen K3."
  );

  SERVICES.forEach((srv, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const w = 87;
    const h = 64;
    const x = ML + col * 91;
    const y = 60 + row * 71;

    drawCard(doc, x, y, w, h, 2.5, WHITE, SLATE_200);

    // Top-left dark number badge
    doc.setFillColor(...NAVY_900);
    doc.roundedRect(x + 5.5, y + 5.5, 11, 10, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(...AMBER_400);
    doc.text(`0${idx + 1}`, x + 11, y + 10.6, { align: "center", baseline: "middle" });

    // SBU code pill
    doc.setFillColor(...SLATE_100);
    doc.roundedRect(x + 19, y + 6.5, 32, 7.5, 1.5, 1.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.2);
    doc.setTextColor(...AMBER_700);
    doc.text(srv.category_code, x + 35, y + 10.4, { align: "center", baseline: "middle" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY_900);
    const titleLines = doc.splitTextToSize(srv.title, w - 11).slice(0, 2);
    doc.text(titleLines, x + 5.5, y + 22);

    const descY = titleLines.length > 1 ? y + 30.5 : y + 27.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(...SLATE_500);
    const descLines = doc.splitTextToSize(srv.short_description, w - 11).slice(0, 3);
    doc.text(descLines, x + 5.5, descY);

    const dividerY = y + 42.5;
    doc.setDrawColor(...SLATE_200);
    doc.line(x + 5.5, dividerY, x + w - 5.5, dividerY);

    srv.deliverables.slice(0, 3).forEach((d, di) => {
      const dy = dividerY + 5.2 + di * 5.2;
      doc.setFillColor(...AMBER_500);
      doc.circle(x + 7.5, dy - 0.6, 0.85, "F");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.35);
      doc.setTextColor(...SLATE_700);
      doc.text(doc.splitTextToSize(d, w - 15).slice(0, 1), x + 10.5, dy);
    });
  });

  // =========================================================================
  // PAGE 8 — SISTEM KERJA, PROPORSI BIAYA & SMK3 (Zero-Overlap Precision Layout!)
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 8, "06", "Sistem Kerja & K3", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "06",
    "Metodologi & Mutu",
    "Sistem Kerja & Struktur Biaya",
    "Komposisi proporsi biaya transparan serta 5 tahapan pelaksanaan proyek hingga serah terima PHO–FHO."
  );

  // Clean Horizontal Stacked Bar Chart (Modern, ultra-crisp, ZERO crossing lines!)
  drawCard(doc, ML, 59, CW, 46, 2.5, WHITE, SLATE_200);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.setTextColor(...NAVY_900);
  doc.text("PROPORSI KOMPOSISI BIAYA KONSTRUKSI (ACUAN AHSP 2026)", ML + 6, 68);

  const barX = ML + 6;
  const barY = 73;
  const barW = CW - 12;
  const barH = 11;
  const segments = [
    { pct: 56, label: "Material SNI", color: AMBER_500, textCol: NAVY_950 },
    { pct: 24, label: "Upah Tenaga Kerja", color: NAVY_900, textCol: WHITE },
    { pct: 11, label: "Overhead, K3 & QC", color: AMBER_700, textCol: WHITE },
    { pct: 9, label: "Peralatan & Armada", color: SLATE_500, textCol: WHITE },
  ];

  let curX = barX;
  segments.forEach((seg) => {
    const sw = (seg.pct / 100) * barW;
    doc.setFillColor(...seg.color);
    doc.rect(curX, barY, sw, barH, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(...seg.textCol);
    doc.text(`${seg.pct}%`, curX + sw / 2, barY + barH / 2 + 0.3, {
      align: "center",
      baseline: "middle",
    });
    curX += sw;
  });

  // Clean 4-column legend row directly beneath stacked bar
  segments.forEach((seg, i) => {
    const lx = barX + i * (barW / 4);
    doc.setFillColor(...seg.color);
    doc.roundedRect(lx, 91, 4, 4, 0.8, 0.8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...NAVY_900);
    doc.text(`${seg.pct}%`, lx + 6, 93.3, { baseline: "middle" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.6);
    doc.setTextColor(...SLATE_500);
    doc.text(seg.label, lx, 99.5);
  });

  // 5 Balanced Workflow Step Cards connected by clean vertical rail
  const railX = ML + 7;
  const stepStartY = 115;
  const stepPitch = 23.5;
  const stepH = 18.5;

  doc.setDrawColor(...AMBER_500);
  doc.setLineWidth(1.0);
  doc.line(railX, stepStartY + stepH / 2, railX, stepStartY + 4 * stepPitch + stepH / 2);

  PROJECT_WORKFLOW_STEPS.forEach((st, idx) => {
    const y = stepStartY + idx * stepPitch;
    const cy = y + stepH / 2;
    drawCard(doc, ML + 17, y, CW - 17, stepH, 2.2, WHITE, SLATE_200);

    doc.setFillColor(...NAVY_900);
    doc.circle(railX, cy, 6.2, "F");
    doc.setFillColor(...AMBER_500);
    doc.circle(railX, cy, 4.9, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...NAVY_950);
    doc.text(st.step, railX, cy + 0.2, { align: "center", baseline: "middle" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...NAVY_900);
    doc.text(st.title, ML + 23, y + 6.4, { baseline: "middle" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(...SLATE_500);
    doc.text(st.description, ML + 23, y + 12.6, {
      maxWidth: CW - 28,
      baseline: "middle",
    });
  });

  // SMK3 Zero Accident Seal Banner
  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, 236, CW, 32, 2.5, 2.5, "F");
  doc.setFillColor(...EMERALD);
  doc.rect(ML, 236, 4, 32, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(110, 231, 183);
  doc.text("KOMITMEN KESELAMATAN KONSTRUKSI  ·  PERMEN PUPR NO. 10/2021", ML + 10, 245.5);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12.5);
  doc.setTextColor(...WHITE);
  doc.text("Didukung Tenaga Ahli Muda K3 Konstruksi Tetap", ML + 10, 254);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.1);
  doc.setTextColor(203, 213, 225);
  doc.text(
    "Setiap proyek dilengkapi Rencana Keselamatan Konstruksi (RKK), inspeksi APD harian, safety briefing, dan petugas K3 SKA.",
    ML + 10,
    261.5
  );

  // =========================================================================
  // PAGE 9 — SHOWCASE PROYEK UNGGULAN (Editorial Magazine Spread)
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 9, "07", "Proyek Unggulan", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "07",
    "Rekam Jejak",
    "Proyek Unggulan",
    "Portofolio terpilih pada sektor jalan, jaringan irigasi, dan gedung perkantoran di Kabupaten Wonogiri."
  );

  const featuredList = PROJECTS.filter((p) => p.is_featured).slice(0, 3);
  const showcaseProjects =
    featuredList.length > 0 ? featuredList : PROJECTS.slice(0, 3);
  const showcase = await Promise.all(
    showcaseProjects.map(async (p) => {
      const cleanRel = (p.image_url || "").replace(/^\/+/, "");
      const dynamicImg = cleanRel ? await loadJpg(cleanRel, 900, 74) : null;
      return {
        p,
        img: dynamicImg || gedungImg,
      };
    })
  );

  showcase.forEach(({ p, img }, idx) => {
    const y = 60 + idx * 71;
    drawCard(doc, ML, y, CW, 62, 2.5, WHITE, SLATE_200);

    if (img) {
      doc.addImage(img, "JPEG", ML, y, 74, 62, undefined, "FAST");
    }
    doc.setFillColor(...AMBER_500);
    doc.rect(ML + 74, y, 2.2, 62, "F");

    const tx = ML + 81.5;
    const tw = CW - 87;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    doc.setTextColor(...AMBER_700);
    doc.text(`${CATEGORY_LABELS[p.category].toUpperCase()}  ·  ${p.year}`, tx, y + 9.5);

    if (!p.hide_value) {
      doc.setFillColor(...NAVY_900);
      doc.roundedRect(ML + CW - 31, y + 5, 26, 6.8, 1.4, 1.4, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.3);
      doc.setTextColor(...AMBER_400);
      doc.text(formatRupiahShort(p.contract_value), ML + CW - 18, y + 8.6, {
        align: "center",
        baseline: "middle",
      });
    }

    const isLongTitle = p.title.length > 70;
    const titleFontSize = isLongTitle ? 8.1 : 10.2;
    const titleLineH = isLongTitle ? 3.5 : 4.3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(titleFontSize);
    doc.setTextColor(...NAVY_900);
    const titleLines = doc.splitTextToSize(p.title, tw).slice(0, 3);
    if (doc.splitTextToSize(p.title, tw).length > 3) {
      titleLines[2] = titleLines[2].replace(/\s*\S*$/, "...");
    }
    const titleStartY = y + 17;
    doc.text(titleLines, tx, titleStartY);

    const summaryStartY = titleStartY + titleLines.length * titleLineH + 2.5;
    const availableSummaryH = y + 43.5 - summaryStartY;
    const maxSummaryLines = Math.max(1, Math.floor(availableSummaryH / 3.1));

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...SLATE_500);
    const summaryLines = doc
      .splitTextToSize(p.summary, tw)
      .slice(0, maxSummaryLines);
    doc.text(summaryLines, tx, summaryStartY);

    doc.setDrawColor(...SLATE_200);
    doc.line(tx, y + 45.5, ML + CW - 5.5, y + 45.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.8);
    doc.setTextColor(...NAVY_900);
    doc.text(
      `No. Kontrak: ${p.contract_number ?? "-"}   ·   ${p.contract_date ?? p.year}`,
      tx,
      y + 51.5
    );
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...SLATE_500);
    doc.text(`${p.client_name}   ·   ${p.location}`, tx, y + 56.8);
  });

  // =========================================================================
  // PAGE 10 — DAFTAR PENGALAMAN KONTRAK RESMI & DAFTAR ARMADA
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 10, "08", "Pengalaman Kontrak & Armada", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "08",
    "Daftar Kontrak Resmi",
    "Pengalaman Kerja & Armada",
    "Rekapitulasi kontrak pekerjaan konstruksi Kabupaten Wonogiri beserta dukungan peralatan berat."
  );

  const totalNilai = PROJECTS.reduce((sum, p) => sum + p.contract_value, 0);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.2);
  doc.setTextColor(...NAVY_900);
  doc.text("REKAPITULASI PENGALAMAN KONTRAK", ML, 61);
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 63.2, 18, 1.2, "F");

  autoTable(doc, {
    startY: 68,
    margin: { left: ML, right: MR },
    head: [["NO", "URAIAN PEKERJAAN", "NO. KONTRAK", "TGL. KONTRAK", "NILAI KONTRAK"]],
    body: PROJECTS.map((p, idx) => [
      String(idx + 1),
      p.title,
      p.contract_number ?? "-",
      p.contract_date ?? String(p.year),
      p.hide_value ? "—" : formatRupiah(p.contract_value),
    ]),
    foot: [["", "TOTAL NILAI KONTRAK", "", "", formatRupiah(totalNilai)]],
    styles: {
      fontSize: 6.9,
      cellPadding: 3.2,
      textColor: SLATE_700,
      lineColor: SLATE_200,
      lineWidth: 0.25,
      valign: "middle",
    },
    headStyles: {
      fillColor: NAVY_900,
      textColor: AMBER_400,
      fontStyle: "bold",
      fontSize: 6.6,
      cellPadding: 3.4,
    },
    footStyles: {
      fillColor: SLATE_100,
      textColor: NAVY_900,
      fontStyle: "bold",
      fontSize: 7.1,
    },
    columnStyles: {
      0: { cellWidth: 8, halign: "center" },
      1: { cellWidth: 68 },
      2: { cellWidth: 44, fontSize: 6.5 },
      3: { cellWidth: 26, halign: "center" },
      4: { cellWidth: 32, halign: "right" },
    },
    alternateRowStyles: { fillColor: SLATE_100 },
  });

  const afterContractsY =
    (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 155;

  // Compact equipment ownership summary box on Page 10
  const totalEqUnits = EQUIPMENT_LIST.reduce((s, e) => s + e.quantity, 0);

  doc.setFillColor(...NAVY_900);
  doc.roundedRect(ML, afterContractsY + 14, CW, 34, 3, 3, "F");
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, afterContractsY + 14, 4, 34, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.setTextColor(...AMBER_400);
  doc.text("RINGKASAN PERALATAN & ARMADA MILIK SENDIRI", ML + 10, afterContractsY + 23);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...WHITE);
  doc.text(
    `${EQUIPMENT_LIST.length} Jenis Peralatan  ·  ${totalEqUnits} Total Unit (Kondisi Baik)`,
    ML + 10,
    afterContractsY + 32
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Seluruh daftar merupakan aset milik sendiri CV MAHARANI (Rincian lengkap pada halaman 11)`,
    ML + 10,
    afterContractsY + 40.5
  );

  // =========================================================================
  // PAGE 11 — DAFTAR PERALATAN MILIK SENDIRI (13 ITEMS / 23 UNITS)
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 11, "09", "Daftar Peralatan", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "09",
    "Dukungan Operasional",
    "Daftar Peralatan",
    `Rekapitulasi ${EQUIPMENT_LIST.length} jenis peralatan (${totalEqUnits} unit) milik sendiri CV MAHARANI dalam kondisi Baik.`
  );

  const eqImgCache = new Map<string, { dataUrl: string; w: number; h: number } | null>();
  const uniqueEqUrls = Array.from(
    new Set(EQUIPMENT_LIST.map((e) => e.image_url).filter((u): u is string => Boolean(u)))
  );
  await Promise.all(
    uniqueEqUrls.map(async (url) => {
      eqImgCache.set(url, await loadPngData(url, 260));
    })
  );

  autoTable(doc, {
    startY: 57,
    margin: { left: ML, right: MR, bottom: 20 },
    head: [["NO", "FOTO", "NAMA PERALATAN", "MERK / TIPE", "THN", "KAPASITAS", "QTY", "STATUS"]],
    body: EQUIPMENT_LIST.map((e, i) => [
      String(i + 1),
      "",
      e.name,
      e.brand && e.brand !== "-" ? e.brand : "-",
      String(e.year_acquired),
      e.capacity,
      `${e.quantity} Unit`,
      e.ownership,
    ]),
    foot: [["", "", "TOTAL UNIT (KONDISI BAIK)", "", "", "", `${totalEqUnits} Unit`, "Milik Sendiri"]],
    styles: {
      fontSize: 6.7,
      cellPadding: { top: 2.2, bottom: 2.2, left: 1.8, right: 1.8 },
      textColor: SLATE_700,
      lineColor: SLATE_200,
      lineWidth: 0.22,
      valign: "middle",
      minCellHeight: 13.8,
    },
    headStyles: {
      fillColor: NAVY_900,
      textColor: AMBER_400,
      fontStyle: "bold",
      fontSize: 6.2,
      minCellHeight: 8.5,
      cellPadding: { top: 2.5, bottom: 2.5, left: 1.8, right: 1.8 },
    },
    footStyles: {
      fillColor: SLATE_100,
      textColor: NAVY_900,
      fontStyle: "bold",
      fontSize: 6.7,
      minCellHeight: 8.5,
    },
    columnStyles: {
      0: { cellWidth: 7, halign: "center" },
      1: { cellWidth: 20, halign: "center" },
      2: { cellWidth: 36, fontStyle: "bold" },
      3: { cellWidth: 38 },
      4: { cellWidth: 10, halign: "center" },
      5: { cellWidth: 31 },
      6: { cellWidth: 14, halign: "center", fontStyle: "bold" },
      7: { cellWidth: 22, halign: "center" },
    },
    alternateRowStyles: { fillColor: SLATE_100 },
    didDrawCell: (data) => {
      if (data.section === "body" && data.column.index === 1) {
        const item = EQUIPMENT_LIST[data.row.index];
        if (!item?.image_url) return;
        const img = eqImgCache.get(item.image_url);
        if (!img) return;
        const padX = 1.6;
        const padY = 1.4;
        const boxW = data.cell.width - padX * 2;
        const boxH = data.cell.height - padY * 2;
        const ratio = img.w / img.h;
        let drawW = boxW;
        let drawH = drawW / ratio;
        if (drawH > boxH) {
          drawH = boxH;
          drawW = drawH * ratio;
        }
        const drawX = data.cell.x + (data.cell.width - drawW) / 2;
        const drawY = data.cell.y + (data.cell.height - drawH) / 2;
        try {
          doc.addImage(img.dataUrl, "PNG", drawX, drawY, drawW, drawH, undefined, "FAST");
        } catch {
          // skip unreadable image safely
        }
      }
    },
  });

  // =========================================================================
  // PAGE 12 — BACK COVER KONTAK RESMI & PENUTUP
  // =========================================================================
  doc.addPage();
  drawPageFrame(doc, 12, "10", "Kontak Resmi & Penutup", COMPANY_INFO);
  drawChapterHeader(
    doc,
    "10",
    "Penutup",
    "Kontak Resmi & Kerja Sama",
    "Hubungi tim kami untuk konsultasi teknis, undangan tender, maupun permintaan penawaran resmi."
  );

  // Clean QR & Commitment card
  drawCard(doc, ML, 64, CW, 56, 3, WHITE, SLATE_200);
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, 64, 3, 56, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...NAVY_900);
  doc.text("Komitmen Kerja Sama & Transparansi", ML + 10, 79);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE_500);
  doc.text(
    doc.splitTextToSize(
      `Seluruh dokumen legalitas perusahaan (${sbuCount} SBU KBLI aktif, NIB, NPWP), daftar peralatan operasional milik sendiri, serta bukti pengalaman kontrak resmi ${COMPANY_INFO.name} siap ditunjukkan pada tahap verifikasi pengadaan.\n\nPindai QR Code di samping untuk mengakses informasi terbaru perusahaan dan portofolio secara online.`,
      CW - 60
    ),
    ML + 10,
    87.5
  );
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...SLATE_200);
  doc.roundedRect(ML + CW - 42, 72, 34, 40, 2, 2, "FD");
  doc.addImage(qrDataUrl, "PNG", ML + CW - 38.5, 75, 27, 27, undefined, "FAST");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.5);
  doc.setTextColor(...NAVY_900);
  doc.text("SCAN WEBSITE", ML + CW - 25, 106.5, { align: "center" });

  // Dramatic Navy Closing Contact Card
  const cY = 148;
  doc.setFillColor(...NAVY_950);
  doc.roundedRect(ML, cY, CW, 88, 3.5, 3.5, "F");
  drawDarkGrid(doc, ML, cY, CW, 88, 12);
  doc.setFillColor(...AMBER_500);
  doc.rect(ML, cY, CW, 3, "F");

  // Brand lockup inside closing card
  doc.setFillColor(...WHITE);
  doc.roundedRect(ML + 10, cY + 11, 52, 14, 2, 2, "F");
  drawLogoMark(doc, ML + 18, cY + 18, 4.8, logoPng);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(...NAVY_900);
  doc.text("CV. MAHARANI", ML + 26, cY + 17.2);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(4.8);
  doc.setTextColor(...SLATE_500);
  doc.text("CIVIL & INFRASTRUCTURE", ML + 26, cY + 21.2);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...AMBER_400);
  doc.text("MARI BERKOLABORASI", ML + 10, cY + 36);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(17.5);
  doc.setTextColor(...WHITE);
  doc.text("Siap Mendukung Setiap", ML + 10, cY + 45);
  doc.setTextColor(...AMBER_400);
  doc.text("Proyek Infrastruktur Anda.", ML + 10, cY + 53);

  doc.setDrawColor(45, 62, 92);
  doc.line(ML + 10, cY + 59, ML + CW - 10, cY + 59);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(214, 222, 232);
  doc.text(`Kantor Pusat  :  ${COMPANY_INFO.address}`, ML + 10, cY + 66.5);
  doc.text(`Perwakilan    :  ${COMPANY_INFO.branchAddress}`, ML + 10, cY + 72.2);
  doc.text(`Telepon / WA  :  ${COMPANY_INFO.whatsappDisplay}   |   ${COMPANY_INFO.phone}`, ML + 10, cY + 77.9);
  const emailList =
    COMPANY_INFO.emails && COMPANY_INFO.emails.length > 0
      ? COMPANY_INFO.emails.join(", ")
      : COMPANY_INFO.email;
  doc.text(`Email & Web   :  ${emailList}   |   ${COMPANY_INFO.website}`, ML + 10, cY + 83.6);

  const buf = Buffer.from(doc.output("arraybuffer"));
  writeCachedPdf(buf, cmsHash);
  return new NextResponse(buf, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": disposition,
      ETag: etag,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-PDF-Cache": "MISS",
    },
  });
}
