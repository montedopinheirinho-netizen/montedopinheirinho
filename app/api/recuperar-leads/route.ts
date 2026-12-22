import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

// Recuperação de leads abandonados (Vercel Cron, 1x/dia — ver vercel.json).
// Envia UM email a quem deixou email+datas COM consentimento e não
// concluiu a reserva nas 2h seguintes. Quem entretanto submeteu pedido
// é marcado como convertido e não recebe nada.
// Requer CRON_SECRET nas env vars da Vercel; sem ele, não corre.
export const dynamic = "force-dynamic";

function lisbonToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const v = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${v("year")}-${v("month")}-${v("day")}`;
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || !process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }
  const supabase = createClient(url, serviceKey);
  const resend = new Resend(process.env.RESEND_API_KEY);

  const cutoff = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
  const { data: leads, error } = await supabase
    .from("booking_requests")
    .select("id, name, email, check_in, check_out, guests, language, created_at")
    .eq("status", "lead_abandonado")
    .lte("created_at", cutoff)
    .order("created_at", { ascending: true })
    .limit(50);
  if (error) {
    return NextResponse.json({ error: "query failed" }, { status: 500 });
  }

  const today = lisbonToday();
  const inPromo = today >= "2027-01-01" && today <= "2027-01-31";
  const promoSoon = today >= "2026-12-01" && today < "2027-01-01";
  let sent = 0;
  let converted = 0;

  for (const lead of leads ?? []) {
    // Já submeteu um pedido a sério depois do lead? Não incomodar.
    const { data: bookings } = await supabase
      .from("booking_requests")
      .select("id")
      .eq("email", lead.email)
      .neq("status", "lead_abandonado")
      .gte("created_at", lead.created_at)
      .limit(1);
    if (bookings && bookings.length > 0) {
      await supabase.from("booking_requests").update({ status: "lead_convertido" }).eq("id", lead.id);
      converted++;
      continue;
    }

    const en = lead.language === "en";
    const promoLine = inPromo
      ? en
        ? "Book in January and get 15% off your 2027 stay (25% for 30+ nights), applied automatically — discounts do not combine."
        : "Reserve em janeiro e tenha 15% de desconto na sua estadia de 2027 (25% em 30+ noites), aplicado automaticamente — os descontos não são cumulativos."
      : promoSoon
        ? en
          ? "From 1 January, bookings for 2027 stays get 15% off (25% for 30+ nights)."
          : "A partir de 1 de janeiro, as reservas para estadias em 2027 têm 15% de desconto (25% em 30+ noites)."
        : en
          ? "Long stays get 15% off (7+ nights) and 25% off (30+ nights)."
          : "Estadias longas têm 15% de desconto (7+ noites) e 25% (30+ noites).";
    const link = en
      ? "https://www.montedopinheirinho.com/en/book"
      : "https://www.montedopinheirinho.com/reservas";

    const { error: sendError } = await resend.emails.send({
      from: "Monte do Pinheirinho <reservas@montedopinheirinho.com>",
      to: lead.email,
      replyTo: "montedopinheirinho@gmail.com",
      subject: en
        ? "Your dates at Monte do Pinheirinho are still available"
        : "As suas datas no Monte do Pinheirinho ainda estão disponíveis",
      html: `<div style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;color:#444;line-height:1.6">
        <div style="background-color:#084063;padding:32px 20px;text-align:center">
          <h1 style="color:#fff;font-weight:300;letter-spacing:4px;text-transform:uppercase;font-size:18px;margin:0">Monte do Pinheirinho</h1>
        </div>
        <div style="padding:32px 30px">
          <p>${en ? "Hello" : "Olá"}${lead.name ? ` ${lead.name}` : ""},</p>
          <p>${en
            ? `You were looking at <strong>${lead.check_in} → ${lead.check_out}</strong> for ${lead.guests} guests — the whole house and 6 hectares, just for your group.`
            : `Estava a ver <strong>${lead.check_in} → ${lead.check_out}</strong> para ${lead.guests} hóspedes — a casa toda e os 6 hectares, só para o vosso grupo.`}</p>
          <p>${promoLine}</p>
          <p style="text-align:center;margin:28px 0">
            <a href="${link}" style="background-color:#084063;color:#fff;padding:14px 28px;text-decoration:none;text-transform:uppercase;letter-spacing:2px;font-size:12px">${en ? "Complete your booking" : "Concluir a reserva"}</a>
          </p>
          <p style="font-size:12px;color:#888">${en
            ? "You received this because you asked for a reminder on our booking page. Reply to this email to stop receiving offers."
            : "Recebeu este email porque pediu um lembrete na nossa página de reservas. Responda a este email para deixar de receber ofertas."}</p>
        </div>
      </div>`,
    });
    if (!sendError) {
      await supabase.from("booking_requests").update({ status: "lead_email_enviado" }).eq("id", lead.id);
      sent++;
    }
  }

  return NextResponse.json({ success: true, leads: leads?.length ?? 0, sent, converted });
}
