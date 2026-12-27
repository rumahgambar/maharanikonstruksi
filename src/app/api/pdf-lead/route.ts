import { NextResponse } from "next/server";
import { pdfLeadSchema } from "@/lib/validation";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = pdfLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data tidak lengkap. Mohon periksa formulir.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("pdf_leads").insert(parsed.data);
      if (error) {
        console.error("[PDF Lead Supabase Insert Error]", error.message);
        return NextResponse.json(
          { error: "Gagal mencatat data unduhan." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, mode: "supabase" }, { status: 201 });
    }

    console.info(
      `[PDF LEAD DEMO] ${parsed.data.full_name} - ${parsed.data.company_name} (${parsed.data.purpose})`
    );
    return NextResponse.json({ ok: true, mode: "demo" }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diproses." },
      { status: 400 }
    );
  }
}
