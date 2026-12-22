"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "../../lib/supabase";
import { ADMIN_EMAIL, DEFAULT_CONFIG, mergeConfig, type SiteConfig } from "../../lib/site-config";

type Pedido = {
  id: string; name: string; email: string; phone: string | null;
  check_in: string; check_out: string; guests: number; notes: string | null;
  status: string; booking_type: string | null; created_at: string;
};

const input = "w-full px-3 py-2.5 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white text-base rounded-none";
const label = "block text-[11px] uppercase tracking-widest font-medium text-[#084063] mb-1.5";
const section = "bg-white border border-stone-200 p-5 sm:p-6 mb-6";
const h2 = "text-sm font-medium uppercase tracking-widest text-[#084063] mb-1";
const hint = "text-xs text-stone-500 font-light mb-4";

export default function AdminClient() {
  const router = useRouter();
  const [auth, setAuth] = useState<"loading" | "ok">("loading");
  const [config, setConfig] = useState<SiteConfig>(structuredClone(DEFAULT_CONFIG));
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [meta, setMeta] = useState<{ updated_at: string; updated_by: string | null } | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [tab, setTab] = useState("promocoes");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      const email = data.session?.user?.email?.toLowerCase();
      if (!data.session || email !== ADMIN_EMAIL) {
        if (data.session) await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }
      setAuth("ok");
      const { data: row } = await supabase
        .from("site_config").select("config, updated_at, updated_by").eq("id", "main").maybeSingle();
      if (row) { setConfig(mergeConfig(row.config)); setMeta(row); }
      const { data: reqs } = await supabase
        .from("booking_requests")
        .select("id,name,email,phone,check_in,check_out,guests,notes,status,booking_type,created_at")
        .order("created_at", { ascending: false }).limit(100);
      if (reqs) setPedidos(reqs as Pedido[]);
    })();
  }, [router]);

  async function save(next: SiteConfig = config) {
    if (!confirm("Guardar e publicar estas alterações no website?")) return;
    setBusy(true); setMsg(null);
    const clean = mergeConfig(next);
    const { error } = await supabase.from("site_config").upsert({
      id: "main", config: clean, updated_at: new Date().toISOString(), updated_by: ADMIN_EMAIL,
    });
    setBusy(false);
    if (error) { setMsg({ ok: false, text: "Não foi possível guardar. Verifica a ligação e tenta outra vez." }); return; }
    setConfig(clean);
    setMeta({ updated_at: new Date().toISOString(), updated_by: ADMIN_EMAIL });
    setMsg({ ok: true, text: "Guardado e publicado. O website atualiza em menos de 1 minuto." });
  }

  async function uploadFoto(file: File) {
    setBusy(true); setMsg(null);
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from("fotos-admin").upload(path, file, { contentType: file.type });
    if (error) { setBusy(false); setMsg({ ok: false, text: "Upload falhou. Usa JPG/PNG/WebP até 10 MB." }); return; }
    const { data } = supabase.storage.from("fotos-admin").getPublicUrl(path);
    const next = structuredClone(config);
    next.fotos.push({
      src: data.publicUrl, visible: true,
      altPt: "Monte do Pinheirinho, Santiago do Cacém, Alentejo",
      altEn: "Monte do Pinheirinho, Santiago do Cacém, Alentejo",
      capPt: "Monte do Pinheirinho", capEn: "Monte do Pinheirinho",
    });
    setBusy(false);
    setConfig(next);
    setMsg({ ok: true, text: "Fotografia carregada. Ajusta a legenda e toca em Guardar e publicar." });
  }

  if (auth === "loading") return <main className="max-w-3xl mx-auto px-4 py-14 text-center text-stone-500 font-light">A verificar sessão…</main>;

  const p = config.promo, r = config.rules, t = config.texts;
  const set = (fn: (c: SiteConfig) => void) => {
    const next = structuredClone(config); fn(next); setConfig(next);
  };
  const numField = (value: number, onChange: (n: number) => void, step = "1") => (
    <input type="number" step={step} value={value} className={input}
      onChange={(e) => onChange(Number(e.target.value))} />
  );
  const tabs: Array<[string, string]> = [
    ["promocoes", "Promoções"], ["precos", "Preços e regras"], ["textos", "Textos"],
    ["fotos", "Fotografias"], ["pedidos", `Pedidos (${pedidos.length})`],
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 pb-28">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-lg font-light uppercase tracking-widest text-[#084063]">Admin do Monte</h1>
        <button onClick={async () => { await supabase.auth.signOut(); router.replace("/admin/login"); }}
          className="text-xs uppercase tracking-widest text-stone-500 underline">Sair</button>
      </div>
      <p className="text-xs text-stone-500 font-light mb-6">
        {ADMIN_EMAIL}
        {meta?.updated_at && <> · última alteração: {new Date(meta.updated_at).toLocaleString("pt-PT")}{meta.updated_by ? ` por ${meta.updated_by}` : ""}</>}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(([id, lbl]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-3 py-2 text-[11px] uppercase tracking-widest ${tab === id ? "bg-[#084063] text-white" : "bg-white border border-stone-200 text-stone-600"}`}>
            {lbl}
          </button>
        ))}
      </div>

      {msg && <p className={`text-sm font-light px-3 py-2 mb-6 ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}

      {tab === "promocoes" && (
        <section className={section}>
          <h2 className={h2}>Promoção</h2>
          <p className={hint}>Desconto aplicado automaticamente nas reservas feitas entre as datas (atualmente já ativo: 22 dez 2026 a 31 jan 2027, estadias em 2027). Não acumula com o desconto de estadia longa — aplica-se só o melhor. O limiar do mês inteiro (noites) define-se em Preços e regras.</p>
          <label className="flex items-center gap-3 mb-4 text-sm font-light">
            <input type="checkbox" checked={p.enabled} className="w-5 h-5 accent-[#084063]"
              onChange={(e) => set((c) => { c.promo.enabled = e.target.checked; })} />
            Promoção ligada
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div><span className={label}>Desconto (%)</span>{numField(p.percent, (n) => set((c) => { c.promo.percent = n; }))}</div>
            <div><span className={label}>Desconto mês inteiro ({r.monthlyNights}+ noites) (%)</span>{numField(p.monthlyPercent, (n) => set((c) => { c.promo.monthlyPercent = n; }))}</div>
            <div><span className={label}>Reservas desde</span><input type="date" value={p.start} className={input} onChange={(e) => set((c) => { c.promo.start = e.target.value; })} /></div>
            <div><span className={label}>Reservas até</span><input type="date" value={p.end} className={input} onChange={(e) => set((c) => { c.promo.end = e.target.value; })} /></div>
            <div><span className={label}>Anunciar a partir de</span><input type="date" value={p.announceFrom} className={input} onChange={(e) => set((c) => { c.promo.announceFrom = e.target.value; })} /></div>
            <div><span className={label}>Ano das estadias (0 = qualquer)</span>{numField(p.stayYear, (n) => set((c) => { c.promo.stayYear = n; }))}</div>
          </div>
          <div className="space-y-4 mt-4">
            <div><span className={label}>Banner PT</span><textarea rows={2} value={p.bannerPt} className={input} onChange={(e) => set((c) => { c.promo.bannerPt = e.target.value; })} /></div>
            <div><span className={label}>Banner EN</span><textarea rows={2} value={p.bannerEn} className={input} onChange={(e) => set((c) => { c.promo.bannerEn = e.target.value; })} /></div>
            <div><span className={label}>Banner antes do início PT</span><textarea rows={2} value={p.bannerSoonPt} className={input} onChange={(e) => set((c) => { c.promo.bannerSoonPt = e.target.value; })} /></div>
            <div><span className={label}>Banner antes do início EN</span><textarea rows={2} value={p.bannerSoonEn} className={input} onChange={(e) => set((c) => { c.promo.bannerSoonEn = e.target.value; })} /></div>
            <div><span className={label}>Nota PT</span><textarea rows={2} value={p.notePt} className={input} onChange={(e) => set((c) => { c.promo.notePt = e.target.value; })} /></div>
            <div><span className={label}>Nota EN</span><textarea rows={2} value={p.noteEn} className={input} onChange={(e) => set((c) => { c.promo.noteEn = e.target.value; })} /></div>
          </div>
          <div className="bg-[#084063] text-white text-center px-4 py-3 mt-6">
            <p className="text-xs font-medium">{p.bannerPt}</p>
            <p className="text-[11px] font-light opacity-80 mt-1">{p.notePt}</p>
          </div>
          <p className="text-xs text-stone-500 font-light mt-2">Pré-visualização do banner. Exemplo: agosto, 5 noites = {config.seasons.find((s) => s.key === "agosto")!.price * 5}€ → {Math.round(config.seasons.find((s) => s.key === "agosto")!.price * 5 * (1 - p.percent / 100))}€ com {p.percent}%.</p>
        </section>
      )}

      {tab === "precos" && (
        <>
          <section className={section}>
            <h2 className={h2}>Preços por época</h2>
            <p className={hint}>Preço por noite (casa toda) e noites mínimas por época.</p>
            <div className="space-y-3">
              {config.seasons.map((s, i) => (
                <div key={s.key} className="grid grid-cols-[1fr_110px_110px] gap-3 items-end">
                  <span className="text-sm font-light pb-3">{s.label}</span>
                  <div><span className={label}>€/noite</span>{numField(s.price, (n) => set((c) => { c.seasons[i].price = n; }))}</div>
                  <div><span className={label}>Mín. noites</span>{numField(s.minStay, (n) => set((c) => { c.seasons[i].minStay = n; }))}</div>
                </div>
              ))}
            </div>
          </section>
          <section className={section}>
            <h2 className={h2}>Capacidade e descontos</h2>
            <p className={hint}>Hóspedes incluídos no preço, máximo, suplemento por pessoa extra e descontos de estadia longa.</p>
            <div className="grid grid-cols-2 gap-4">
              <div><span className={label}>Hóspedes incluídos</span>{numField(r.includedGuests, (n) => set((c) => { c.rules.includedGuests = n; }))}</div>
              <div><span className={label}>Máximo de hóspedes</span>{numField(r.maxGuests, (n) => set((c) => { c.rules.maxGuests = n; }))}</div>
              <div><span className={label}>Suplemento €/noite/pessoa</span>{numField(r.extraGuestFee, (n) => set((c) => { c.rules.extraGuestFee = n; }))}</div>
              <div><span className={label}>Desconto semanal (%)</span>{numField(r.weeklyPercent, (n) => set((c) => { c.rules.weeklyPercent = n; }))}</div>
              <div><span className={label}>A partir de (noites)</span>{numField(r.weeklyNights, (n) => set((c) => { c.rules.weeklyNights = n; }))}</div>
              <div><span className={label}>Desconto mensal (%)</span>{numField(r.monthlyPercent, (n) => set((c) => { c.rules.monthlyPercent = n; }))}</div>
              <div><span className={label}>A partir de (noites)</span>{numField(r.monthlyNights, (n) => set((c) => { c.rules.monthlyNights = n; }))}</div>
            </div>
          </section>
        </>
      )}

      {tab === "textos" && (
        <section className={section}>
          <h2 className={h2}>Textos principais</h2>
          <p className={hint}>Textos da página inicial e da página de reservas, em PT e EN. Os restantes textos do site continuam no código nesta versão.</p>
          <div className="space-y-4">
            {([
              ["heroSubtitlePt", "Homepage — subtítulo PT"], ["heroSubtitleEn", "Homepage — subtítulo EN"],
              ["heroLinePt", "Homepage — linha de destaques PT"], ["heroLineEn", "Homepage — linha de destaques EN"],
              ["reservasIntroPt", "Reservas — introdução PT"], ["reservasIntroEn", "Reservas — introdução EN"],
            ] as Array<[keyof typeof t, string]>).map(([key, lbl]) => (
              <div key={key}><span className={label}>{lbl}</span>
                <textarea rows={key.startsWith("reservas") ? 3 : 2} value={t[key]} className={input}
                  onChange={(e) => set((c) => { c.texts[key] = e.target.value; })} /></div>
            ))}
          </div>
        </section>
      )}

      {tab === "fotos" && (
        <section className={section}>
          <h2 className={h2}>Fotografias da galeria</h2>
          <p className={hint}>Mostrar/esconder, ordem (↑ ↓) e legendas PT/EN. Podes carregar fotografias novas (JPG/PNG/WebP até 10 MB).</p>
          <label className="inline-block px-4 py-2.5 bg-[#084063] text-white text-[11px] uppercase tracking-widest cursor-pointer mb-5">
            + Carregar fotografia
            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadFoto(f); e.target.value = ""; }} />
          </label>
          <div className="space-y-4">
            {config.fotos.map((f, i) => (
              <div key={`${f.src}-${i}`} className={`flex gap-3 border border-stone-100 p-3 ${f.visible ? "" : "opacity-45"}`}>
                <div className="relative w-24 h-20 shrink-0 bg-stone-100">
                  <Image src={f.src} alt={f.altPt} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex-1 space-y-2 min-w-0">
                  <input value={f.capPt} className={input} placeholder="Legenda PT"
                    onChange={(e) => set((c) => { c.fotos[i].capPt = e.target.value; })} />
                  <input value={f.capEn} className={input} placeholder="Caption EN"
                    onChange={(e) => set((c) => { c.fotos[i].capEn = e.target.value; })} />
                  <div className="flex flex-wrap gap-3 text-xs font-light items-center">
                    <label className="flex items-center gap-1.5">
                      <input type="checkbox" checked={f.visible} className="w-4 h-4 accent-[#084063]"
                        onChange={(e) => set((c) => { c.fotos[i].visible = e.target.checked; })} /> Mostrar
                    </label>
                    <button className="underline" disabled={i === 0}
                      onClick={() => set((c) => { [c.fotos[i - 1], c.fotos[i]] = [c.fotos[i], c.fotos[i - 1]]; })}>↑ Subir</button>
                    <button className="underline" disabled={i === config.fotos.length - 1}
                      onClick={() => set((c) => { [c.fotos[i + 1], c.fotos[i]] = [c.fotos[i], c.fotos[i + 1]]; })}>↓ Descer</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === "pedidos" && (
        <section className={section}>
          <h2 className={h2}>Pedidos e leads</h2>
          <p className={hint}>Últimos 100 pedidos de reserva e leads abandonados (só leitura nesta versão).</p>
          {pedidos.length === 0 && <p className="text-sm font-light text-stone-500">Ainda não há pedidos.</p>}
          <div className="space-y-3">
            {pedidos.map((x) => (
              <div key={x.id} className="border border-stone-100 p-3 text-sm font-light">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="font-medium">{x.name || "—"}</strong>
                  <span className="text-[11px] uppercase tracking-widest text-[#084063]">{x.status}</span>
                </div>
                <p className="text-stone-600">{x.check_in} → {x.check_out} · {x.guests} hóspedes{x.booking_type ? ` · ${x.booking_type}` : ""}</p>
                <p className="text-stone-600">{x.email}{x.phone ? ` · ${x.phone}` : ""} · {new Date(x.created_at).toLocaleString("pt-PT")}</p>
                {x.notes && <p className="text-stone-500 mt-1 whitespace-pre-line">{x.notes}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {tab !== "pedidos" && (
        <div className="fixed bottom-0 inset-x-0 bg-white/95 border-t border-stone-200 px-4 py-3">
          <div className="max-w-3xl mx-auto flex gap-3">
            <button disabled={busy} onClick={() => save()}
              className="flex-1 py-3.5 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase disabled:opacity-50">
              {busy ? "A guardar…" : "Guardar e publicar"}
            </button>
            <button disabled={busy}
              onClick={() => { if (confirm("Repor todos os valores atuais de origem (preços, promoção, textos e galeria)?")) save(structuredClone(DEFAULT_CONFIG)); }}
              className="px-4 py-3.5 border border-stone-300 text-xs uppercase tracking-widest text-stone-600">
              Repor valores
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
