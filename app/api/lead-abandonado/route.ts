import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Lead abandonado do formulário de reservas.
// Só guarda com consentimento explícito (checkbox opcional no formulário):
// sem consentimento não há registo nem email promocional (RGPD).
// Reutiliza booking_requests com status próprio ("lead_abandonado"), que
// não bloqueia datas (o calendário só lê confirmado/pendente/externo).
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, check_in, check_out, guests, language, consent } = body ?? {};

    if (consent !== true) {
      return NextResponse.json({ error: "consent required" }, { status: 400 });
    }
    const cleanEmail = String(email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "invalid email" }, { status: 400 });
    }
    const dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRe.test(check_in ?? "") || !dateRe.test(check_out ?? "") || check_in >= check_out) {
      return NextResponse.json({ error: "invalid dates" }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) {
      return NextResponse.json({ error: "not configured" }, { status: 503 });
    }
    const supabase = createClient(url, serviceKey);

    // Evitar duplicados recentes do mesmo email+datas (24h).
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: existing } = await supabase
      .from("booking_requests")
      .select("id")
      .eq("email", cleanEmail)
      .eq("check_in", check_in)
      .eq("check_out", check_out)
      .eq("status", "lead_abandonado")
      .gte("created_at", since)
      .limit(1);
    if (existing && existing.length > 0) {
      return NextResponse.json({ success: true, duplicate: true });
    }

    const { error } = await supabase.from("booking_requests").insert([
      {
        name: String(name ?? "").slice(0, 120),
        email: cleanEmail,
        phone: "",
        booking_type: "Alojamento Exclusivo",
        language: language === "en" ? "en" : "pt",
        check_in,
        check_out,
        guests: Math.min(12, Math.max(1, Number(guests) || 2)),
        notes: "[Lead abandonado | consentimento email promocional: sim]",
        total_price: 0,
        action_type: "lead_abandonado",
        status: "lead_abandonado",
      },
    ]);
    if (error) {
      return NextResponse.json({ error: "insert failed" }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
