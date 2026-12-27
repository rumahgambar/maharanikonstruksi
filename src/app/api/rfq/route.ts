import { NextResponse } from "next/server";
import { rfqSchema } from "@/lib/validation";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = rfqSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data tidak valid. Periksa kembali isian formulir.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const reference_code = `RFQ-${crypto
      .randomUUID()
      .slice(0, 8)
      .toUpperCase()}`;

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("rfq_inquiries").insert({
        reference_code,
        ...parsed.data,
        status: "baru",
        source: "website",
      });

      if (error) {
        console.error("[RFQ Supabase Insert Error]", error.message);
        return NextResponse.json(
          { error: "Gagal menyimpan data ke database." },
          { status: 500 }
        );
      }

      // Hook notifikasi (Email / Telegram / Slack dapat disambungkan di sini)
      console.info(
        `[RFQ NOTIFICATION] ${reference_code} dari ${parsed.data.company_name} (${parsed.data.email}) — tersimpan di Supabase.`
      );

      return NextResponse.json(
        { ok: true, reference_code, mode: "supabase" },
        { status: 201 }
      );
    }

    // Graceful demo mode jika env Supabase belum disetel
    console.info(
      `[RFQ DEMO MODE] ${reference_code} dari ${parsed.data.company_name} (${parsed.data.phone})`
    );
    return NextResponse.json(
      { ok: true, reference_code, mode: "demo" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diproses." },
      { status: 400 }
    );
  }
}
