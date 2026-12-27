import { ORG_STRUCTURE } from "@/lib/data";

interface BoxProps {
  title: string;
  name?: string | null;
  note?: string;
  variant?: "commissioner" | "director" | "staff" | "division" | "unit";
  compact?: boolean;
}

function OrgBox({
  title,
  name,
  note,
  variant = "unit",
  compact = false,
}: BoxProps) {
  const filled = Boolean(name);

  if (variant === "commissioner") {
    return (
      <div className="relative rounded-lg bg-gradient-to-b from-sky-500/25 to-navy-900 border-2 border-sky-400 px-5 py-2.5 text-center shadow-lg shadow-sky-500/15 min-w-[200px]">
        <p className="font-display font-extrabold text-xs uppercase tracking-wider text-sky-300 underline underline-offset-4 decoration-sky-400/70">
          {title}
        </p>
        <p className="font-display font-bold text-base text-white mt-1">
          {name}
        </p>
        {note && <p className="text-[10.5px] text-slate-300 mt-0.5">{note}</p>}
      </div>
    );
  }

  if (variant === "director") {
    return (
      <div className="relative rounded-lg bg-gradient-to-b from-amber-500/25 to-navy-900 border-2 border-amber-400 px-5 py-3 text-center shadow-lg shadow-amber-500/15 min-w-[200px]">
        <p className="font-display font-extrabold text-xs uppercase tracking-wider text-amber-300 underline underline-offset-4 decoration-amber-400/70">
          {title}
        </p>
        <p className="font-display font-bold text-base text-white mt-1.5">
          {name}
        </p>
        {note && <p className="text-[10.5px] text-slate-300 mt-0.5">{note}</p>}
      </div>
    );
  }

  if (variant === "staff") {
    return (
      <div className="rounded-lg bg-navy-900 border border-amber-400/60 px-3.5 py-2.5 text-center min-w-[155px] shadow-sm">
        <p className="font-display font-bold text-[11px] text-amber-300 underline underline-offset-2 decoration-amber-400/50">
          {title}
        </p>
        <p className="text-xs font-bold text-white mt-1">
          {name ?? "Menyusul"}
        </p>
      </div>
    );
  }

  if (variant === "division") {
    return (
      <div className="rounded-lg bg-navy-800 border-2 border-amber-400/60 px-3.5 py-2.5 text-center shadow-md w-full min-h-[64px] flex flex-col items-center justify-center">
        <p className="font-display font-extrabold text-[11.5px] text-amber-300 underline underline-offset-4 decoration-amber-400/50 leading-snug">
          {title}
        </p>
        {name && (
          <p className="text-xs font-semibold text-white mt-1">{name}</p>
        )}
        {note && (
          <p className="text-[10px] text-slate-400 mt-0.5">{note}</p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`rounded-lg px-2.5 py-2 text-center h-full flex flex-col justify-center ${
        filled
          ? "bg-navy-900 border border-amber-400/70 shadow-sm"
          : "bg-navy-950/50 border border-dashed border-slate-600/90"
      } ${compact ? "min-h-[58px]" : "min-h-[64px]"}`}
    >
      <p
        className={`font-display font-bold text-[10.5px] leading-tight underline underline-offset-2 ${
          filled
            ? "text-amber-300 decoration-amber-400/50"
            : "text-slate-300 decoration-slate-600"
        }`}
      >
        {title}
      </p>
      <p
        className={`text-[11.5px] mt-1 leading-tight ${
          filled ? "font-bold text-white" : "italic text-slate-500"
        }`}
      >
        {name ?? "Menyusul"}
      </p>
      {note && (
        <p
          className={`text-[9.5px] mt-0.5 font-mono ${
            filled ? "text-amber-400/80" : "text-slate-500"
          }`}
        >
          {note}
        </p>
      )}
    </div>
  );
}

function DownArrow({ height = "h-5" }: { height?: string }) {
  return (
    <div className={`relative w-[1.5px] ${height} bg-amber-400/70 mx-auto`}>
      <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-amber-400" />
    </div>
  );
}

export function OrgChart() {
  const staffDivision = ORG_STRUCTURE.divisions.find(
    (d) => d.id === "admin-keuangan"
  );
  const coreDivisions = ORG_STRUCTURE.divisions.filter(
    (d) => d.id !== "admin-keuangan"
  );

  // Map Bidang units to each core division (Logistik & Peralatan shown in bottom support bar)
  const unitsByDivision: {
    id: string;
    title: string;
    subtitle: string;
    units: { title: string; name: string | null; note?: string }[];
  }[] = coreDivisions.map((div) => {
    const filtered = div.members.filter(
      (m) => m.role !== "Logistik & Peralatan"
    );
    return {
      id: div.id,
      title: `Divisi ${div.title}`,
      subtitle: `${filtered.length} Bidang`,
      units: filtered.map((m) => ({
        title: m.role
          .replace(/^Ahli Muda Bidang Keahlian /, "Bid. ")
          .replace(/^Ahli Muda /, "Bid. ")
          .replace(/^Pelaksana Pemeliharaan /, "Bid. ")
          .replace(/^Pelaksana /, "Bid. ")
          .replace(/^Estimator & Perencanaan Tender$/, "Bid. Estimasi & Tender"),
        name: m.name,
        note: m.note,
      })),
    };
  });

  const staffItems = staffDivision?.members ?? [];

  return (
    <div className="mb-12 rounded-2xl dark-glass p-5 sm:p-8 border border-slate-800/90 overflow-x-auto">
      {/* Header & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
            Bagan Organisasi
          </p>
          <h3 className="font-display font-bold text-xl text-white">
            Struktur Organisasi CV MAHARANI
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
            Personel Aktif
          </span>
        </div>
      </div>

      {/* Desktop / Wide Corporate Chart (exact reference layout) */}
      <div className="min-w-[960px] w-full px-1">
        {/* Row 0: Komisaris (Center Top) */}
        {ORG_STRUCTURE.commissioner && (
          <div className="flex flex-col items-center">
            <OrgBox
              variant="commissioner"
              title={ORG_STRUCTURE.commissioner.role}
              name={ORG_STRUCTURE.commissioner.name}
              note={ORG_STRUCTURE.commissioner.note}
            />
            <DownArrow height="h-6" />
          </div>
        )}

        {/* Row 1: Direktur (Center) + Staff Boxes branching to the RIGHT */}
        <div className="relative flex items-start justify-center">
          {/* Spacer left to balance staff boxes visually while keeping Direktur centered */}
          <div className="w-[340px] shrink-0" aria-hidden="true" />

          {/* Direktur center */}
          <div className="relative flex flex-col items-center shrink-0">
            <OrgBox
              variant="director"
              title={ORG_STRUCTURE.director.role}
              name={ORG_STRUCTURE.director.name}
              note={ORG_STRUCTURE.director.note}
            />
            {/* Main vertical line down from Direktur to Division Bus */}
            <div className="w-[1.5px] h-10 bg-amber-400/70" />
          </div>

          {/* Sideways Staff Branch (to the right of Direktur) */}
          <div className="relative w-[340px] shrink-0 pt-6">
            {/* Single continuous horizontal line from Direktur right border to 2nd staff center */}
            <div className="relative flex items-start">
              <div className="w-7 shrink-0" />
              <div className="relative flex-1 grid grid-cols-2 gap-3">
                {/* Continuous horizontal connector line (zero gaps, exact Y alignment) */}
                <div
                  className="pointer-events-none absolute top-0 -left-7 right-1/4 h-[1.5px] bg-slate-500"
                  style={{ right: "calc(25% - 3px)" }}
                />
                {staffItems.map((st) => (
                  <div
                    key={st.role}
                    className="relative flex flex-col items-center"
                  >
                    <div className="relative w-[1.5px] h-4 bg-slate-500 mx-auto">
                      <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[4.5px] border-t-slate-400" />
                    </div>
                    <div className="w-full">
                      <OrgBox
                        variant="staff"
                        title={st.role}
                        name={st.name}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 & 3: Divisions (Horizontal) -> Bidang Units (Horizontal) */}
        <div
          className="grid gap-3 items-stretch"
          style={{
            gridTemplateColumns: "2fr 3fr 4fr",
          }}
        >
          {unitsByDivision.map((div, dIdx) => {
            const isFirst = dIdx === 0;
            const isLast = dIdx === unitsByDivision.length - 1;
            const uCount = div.units.length;

            return (
              <div key={div.id} className="relative flex flex-col items-center h-full">
                {/* Horizontal Bus connecting Direktur -> Divisions */}
                <div className="relative w-full h-6 shrink-0">
                  {!isFirst && (
                    <div className="absolute top-0 -left-1.5 right-1/2 h-[1.5px] bg-amber-400/70" />
                  )}
                  {!isLast && (
                    <div className="absolute top-0 left-1/2 -right-1.5 h-[1.5px] bg-amber-400/70" />
                  )}
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2">
                    <DownArrow height="h-6" />
                  </div>
                </div>

                {/* Division Box (uniform height so all Bidang rows align!) */}
                <div className="w-full px-1 shrink-0">
                  <OrgBox
                    variant="division"
                    title={div.title}
                    note={div.subtitle}
                  />
                </div>

                {/* Vertical stem down from Division box to its Bidang Bus */}
                <div className="w-[1.5px] h-5 bg-amber-400/60 shrink-0" />

                {/* Bidang Units Row (fills remaining height evenly) */}
                <div
                  className="grid w-full gap-2 flex-1 items-stretch"
                  style={{
                    gridTemplateColumns: `repeat(${uCount}, minmax(0, 1fr))`,
                  }}
                >
                  {div.units.map((u, uIdx) => {
                    const uFirst = uIdx === 0;
                    const uLast = uIdx === uCount - 1;

                    return (
                      <div key={u.title} className="flex flex-col items-center h-full">
                        {/* Top bus line connecting Division -> Bidang */}
                        <div className="relative w-full h-5 shrink-0">
                          {!uFirst && (
                            <div className="absolute top-0 -left-1 right-1/2 h-[1.5px] bg-amber-400/60" />
                          )}
                          {!uLast && (
                            <div className="absolute top-0 left-1/2 -right-1 h-[1.5px] bg-amber-400/60" />
                          )}
                          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2">
                            <DownArrow height="h-5" />
                          </div>
                        </div>

                        {/* Bidang Unit Box */}
                        <div className="w-full flex-1">
                          <OrgBox
                            variant="unit"
                            title={u.title}
                            name={u.name}
                            note={u.note}
                            compact
                          />
                        </div>

                        {/* Bottom vertical stem connecting down to Collector Bar */}
                        <div className="w-[1.5px] h-4 bg-slate-600 shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous bottom collector line across all 9 Bidang columns */}
        <div
          className="relative w-full h-[1.5px]"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 h-[1.5px] bg-slate-600"
            style={{ left: "5.4%", right: "5.4%" }}
          />
        </div>

        {/* Row 4: Bottom Collector Arrow -> Support Teams Summary Bar */}
        <div className="flex flex-col items-center">
          <DownArrow height="h-5" />
          <div className="w-full rounded-lg bg-navy-900 border border-slate-600/90 px-6 py-3 text-center shadow-md">
            <p className="font-display font-bold text-xs sm:text-sm text-slate-200 tracking-wide">
              Staf Pendukung Operasional, Logistik &amp; Operator Peralatan (23
              Unit Milik Sendiri), Mandor &amp; Pekerja Lapangan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
