import { ExternalLink, MapPin } from "lucide-react";
import type { CompanyInfo } from "@/lib/cms-store";

function resolveEmbedUrl(raw: string | undefined, fallbackAddress: string) {
  const input = (raw ?? "").trim();
  if (!input) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      fallbackAddress
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  // If admin pasted the full <iframe src="..."> snippet from Google Maps
  const iframeMatch = input.match(/src=["']([^"']+)["']/i);
  if (iframeMatch?.[1]) {
    return iframeMatch[1];
  }

  // If admin pasted coordinates e.g. "-7.812345, 111.123456"
  if (/^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(input)) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      input
    )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  }

  // If already a Google Maps embed URL
  if (input.includes("/maps/embed") || input.includes("output=embed")) {
    return input;
  }

  // Any other text/address or link fallback
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    input
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function OfficeMap({
  companyInfo,
  title = "Lokasi Kantor Pusat",
}: {
  companyInfo: CompanyInfo;
  title?: string;
}) {
  const embedSrc = resolveEmbedUrl(
    companyInfo.mapEmbedUrl,
    companyInfo.address
  );
  const directLink =
    companyInfo.mapLinkUrl?.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      companyInfo.address
    )}`;

  return (
    <div className="dark-glass rounded-2xl overflow-hidden border border-slate-800/90 shadow-xl">
      <div className="px-5 py-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
              Peta Lokasi
            </p>
            <h3 className="font-display font-bold text-base text-white leading-snug">
              {title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {companyInfo.address}
            </p>
          </div>
        </div>

        <a
          href={directLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-400/35 text-amber-300 hover:text-navy-950 font-bold text-xs transition-colors shrink-0"
        >
          Buka di Google Maps
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="relative w-full h-[320px] sm:h-[360px] bg-navy-950">
        <iframe
          src={embedSrc}
          title={`Peta Lokasi ${companyInfo.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
