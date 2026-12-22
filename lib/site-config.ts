import { GALERIA_MONTE } from "./galeria";

// Configuração editável no /admin (tabela site_config no Supabase).
// Estes valores por omissão são EXATAMENTE os atuais em produção: se a
// base de dados falhar ou estiver vazia, o site usa-os e nunca parte
// nem mostra preços errados/vazios.
export const ADMIN_EMAIL = "franciscomaria.sg@gmail.com";

export type SeasonKey = "base" | "maio" | "junho" | "julho" | "agosto" | "setembro" | "natal";
export type Season = { key: SeasonKey; label: string; price: number; minStay: number };
export type FotoConfig = {
  src: string; altPt: string; altEn: string; capPt: string; capEn: string; visible: boolean;
};
export type SiteConfig = {
  promo: {
    enabled: boolean; percent: number; monthlyPercent: number;
    start: string; end: string; announceFrom: string; stayYear: number;
    bannerPt: string; bannerEn: string; bannerSoonPt: string; bannerSoonEn: string;
    notePt: string; noteEn: string; labelPt: string; labelEn: string;
  };
  seasons: Season[];
  rules: {
    includedGuests: number; maxGuests: number; extraGuestFee: number;
    weeklyPercent: number; weeklyNights: number; monthlyPercent: number; monthlyNights: number;
  };
  texts: {
    heroSubtitlePt: string; heroSubtitleEn: string; heroLinePt: string; heroLineEn: string;
    reservasIntroPt: string; reservasIntroEn: string;
  };
  fotos: FotoConfig[];
};

export const DEFAULT_CONFIG: SiteConfig = {
  promo: {
    enabled: true, percent: 15, monthlyPercent: 25,
    start: "2026-12-22", end: "2027-01-31", announceFrom: "2026-12-22", stayYear: 2027,
    bannerPt: "15% de desconto em reservas feitas até 31 de janeiro, para estadias em 2027 — e 25% em estadias de um mês inteiro (29+ noites)",
    bannerEn: "15% off bookings made by 31 January, for stays in 2027 — and 25% off stays of a full month (29+ nights)",
    bannerSoonPt: "Em breve: 15% de desconto em reservas para estadias em 2027 — e 25% em estadias de um mês inteiro (29+ noites)",
    bannerSoonEn: "Coming soon: 15% off bookings for stays in 2027 — and 25% off stays of a full month (29+ nights)",
    notePt: "Aplicado automaticamente no total. Não é cumulativo: aplica-se só o melhor desconto (29+ noites: 25%). Eventos sob orçamento, fora da promoção.",
    noteEn: "Applied automatically to the total. Discounts do not combine: only the best one applies (29+ nights: 25%). Events are quoted separately and excluded.",
    labelPt: "Desconto Ano Novo aplicado", labelEn: "New Year discount applied",
  },
  seasons: [
    { key: "base", label: "Época base (out–abr, exceto Natal)", price: 550, minStay: 2 },
    { key: "maio", label: "Maio", price: 600, minStay: 2 },
    { key: "junho", label: "Junho", price: 600, minStay: 3 },
    { key: "julho", label: "Julho", price: 650, minStay: 4 },
    { key: "agosto", label: "Agosto", price: 700, minStay: 5 },
    { key: "setembro", label: "Setembro", price: 600, minStay: 3 },
    { key: "natal", label: "Natal / Ano Novo (22 dez–6 jan)", price: 700, minStay: 3 },
  ],
  rules: {
    includedGuests: 10, maxGuests: 12, extraGuestFee: 75,
    weeklyPercent: 15, weeklyNights: 7, monthlyPercent: 25, monthlyNights: 29,
  },
  texts: {
    heroSubtitlePt: "A casa toda e os 6 hectares, só para o vosso grupo de 10–12 pessoas",
    heroSubtitleEn: "The whole house and grounds, exclusively yours — sleeps 10–12",
    heroLinePt: "6 hectares em Santiago do Cacém · 20 min de Porto Covo · 1h30 de Lisboa · desde 550€/noite",
    heroLineEn: "6 hectares near Santiago do Cacém · 20 min from Porto Covo · 1h30 from Lisbon · from €550/night",
    reservasIntroPt: "Reserva direta, sem comissões: a casa toda e os 6 hectares em exclusivo para o vosso grupo de 10–12 pessoas, com piscina privada, desde 550€/noite. Nunca alugamos quartos. Escolha as datas no calendário e simule o valor da estadia.",
    reservasIntroEn: "Book direct, with no booking fees: the whole house and 6 hectares exclusively for your group of 10–12, with a private pool, from €550/night. We never rent rooms. Pick your dates on the calendar to see the total for your stay.",
  },
  fotos: GALERIA_MONTE.map((f) => ({ ...f, visible: true })),
};

const num = (v: unknown, fallback: number, min: number, max: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) && n >= min && n <= max ? n : fallback;
};
const str = (v: unknown, fallback: string, max = 600) =>
  typeof v === "string" && v.trim() ? v.slice(0, max) : fallback;
const date = (v: unknown, fallback: string) =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : fallback;

/** Funde config guardada com os defaults, validando tudo. Nunca lança. */
export function mergeConfig(raw: unknown): SiteConfig {
  const d = DEFAULT_CONFIG;
  if (!raw || typeof raw !== "object") return structuredClone(d);
  const r = raw as Record<string, any>;
  const p = (r.promo ?? {}) as Record<string, any>;
  const rules = (r.rules ?? {}) as Record<string, any>;
  const texts = (r.texts ?? {}) as Record<string, any>;
  const seasons = d.seasons.map((s) => {
    const found = Array.isArray(r.seasons) ? r.seasons.find((x: any) => x?.key === s.key) : null;
    return found
      ? { ...s, price: num(found.price, s.price, 1, 100000), minStay: Math.round(num(found.minStay, s.minStay, 1, 60)) }
      : { ...s };
  });
  let fotos: FotoConfig[] = d.fotos.map((f) => ({ ...f }));
  if (Array.isArray(r.fotos) && r.fotos.length) {
    const clean = r.fotos
      .filter((f: any) => f && typeof f.src === "string" && (f.src.startsWith("/") || f.src.startsWith("https://")))
      .slice(0, 60)
      .map((f: any) => ({
        src: f.src.slice(0, 500),
        altPt: str(f.altPt, "Monte do Pinheirinho, Santiago do Cacém, Alentejo", 300),
        altEn: str(f.altEn, "Monte do Pinheirinho, Santiago do Cacém, Alentejo", 300),
        capPt: str(f.capPt, "Monte do Pinheirinho", 160),
        capEn: str(f.capEn, "Monte do Pinheirinho", 160),
        visible: f.visible !== false,
      }));
    if (clean.length) fotos = clean;
  }
  return {
    promo: {
      enabled: p.enabled !== false,
      percent: num(p.percent, d.promo.percent, 0, 90),
      monthlyPercent: num(p.monthlyPercent, d.promo.monthlyPercent, 0, 90),
      start: date(p.start, d.promo.start), end: date(p.end, d.promo.end),
      announceFrom: date(p.announceFrom, d.promo.announceFrom),
      stayYear: Math.round(num(p.stayYear, d.promo.stayYear, 0, 2100)),
      bannerPt: str(p.bannerPt, d.promo.bannerPt), bannerEn: str(p.bannerEn, d.promo.bannerEn),
      bannerSoonPt: str(p.bannerSoonPt, d.promo.bannerSoonPt), bannerSoonEn: str(p.bannerSoonEn, d.promo.bannerSoonEn),
      notePt: str(p.notePt, d.promo.notePt), noteEn: str(p.noteEn, d.promo.noteEn),
      labelPt: str(p.labelPt, d.promo.labelPt, 120), labelEn: str(p.labelEn, d.promo.labelEn, 120),
    },
    seasons,
    rules: {
      includedGuests: Math.round(num(rules.includedGuests, d.rules.includedGuests, 1, 50)),
      maxGuests: Math.round(num(rules.maxGuests, d.rules.maxGuests, 1, 100)),
      extraGuestFee: num(rules.extraGuestFee, d.rules.extraGuestFee, 0, 10000),
      weeklyPercent: num(rules.weeklyPercent, d.rules.weeklyPercent, 0, 90),
      weeklyNights: Math.round(num(rules.weeklyNights, d.rules.weeklyNights, 1, 90)),
      monthlyPercent: num(rules.monthlyPercent, d.rules.monthlyPercent, 0, 90),
      monthlyNights: Math.round(num(rules.monthlyNights, d.rules.monthlyNights, 1, 365)),
    },
    texts: {
      heroSubtitlePt: str(texts.heroSubtitlePt, d.texts.heroSubtitlePt, 240),
      heroSubtitleEn: str(texts.heroSubtitleEn, d.texts.heroSubtitleEn, 240),
      heroLinePt: str(texts.heroLinePt, d.texts.heroLinePt, 300),
      heroLineEn: str(texts.heroLineEn, d.texts.heroLineEn, 300),
      reservasIntroPt: str(texts.reservasIntroPt, d.texts.reservasIntroPt),
      reservasIntroEn: str(texts.reservasIntroEn, d.texts.reservasIntroEn),
    },
    fotos,
  };
}
