"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { DEFAULT_CONFIG, type SiteConfig } from "../../lib/site-config";

// --- Componente de Dropdown Personalizado ---
interface Option {
  value: string;
  label: string;
}

function CustomSelect({ 
  options, 
  value, 
  onChange, 
  label,
  name,
  placeholder = "Selecione uma opção..."
}: {
  options: Option[],
  value: string,
  onChange: (val: string) => void,
  label: string,
  name: string,
  placeholder?: string
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(o => o.value === value);

  return (
    <div className="relative w-full" ref={selectRef}>
      <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{label}</label>
      <input type="hidden" name={name} value={value} />
      
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-700 text-sm sm:text-base cursor-pointer flex justify-between items-center transition-colors hover:border-[#084063]"
      >
        <span className="truncate pr-4">{selectedOption ? selectedOption.label : placeholder}</span>
        <svg className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-stone-200 shadow-lg max-h-60 overflow-y-auto">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`px-4 py-3 text-sm cursor-pointer hover:bg-stone-50 transition-colors ${value === option.value ? "bg-stone-50 font-medium text-[#084063]" : "text-stone-600"}`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// -------------------------------------------

interface ReservasClientProps {
  /** Ano e mês (0-11) atuais em Europe/Lisbon, calculados no servidor. */
  initialYear: number;
  initialMonth: number;
  /** Data de hoje em Europe/Lisbon (AAAA-MM-DD), calculada no servidor. */
  initialToday: string;
  /** Língua da interface; a lógica e os preços são os mesmos. */
  locale?: "pt" | "en";
  /** Configuração editável no /admin (com fallback para os valores atuais). */
  config?: SiteConfig;
}

const STRINGS = {
  pt: {
    title: "Disponibilidade e preços por noite",
    intro:
      "Reserva direta, sem comissões: a casa toda e os 6 hectares em exclusivo para o vosso grupo de 10–12 pessoas, com piscina privada, desde 550€/noite. Nunca alugamos quartos. Escolha as datas no calendário e simule o valor da estadia.",
    capacityTitle: "Capacidade & Suplementos",
    capacity: <>Incluído para até <strong>10 hóspedes</strong>. Máximo de <strong>12 hóspedes</strong> (+75€/noite por pessoa adicional).</>,
    discountsTitle: "Descontos de Estadia",
    discounts: <>• <strong>15% de desconto</strong> em 7+ noites.<br />• <strong>25% de desconto</strong> em estadias de um mês inteiro (29+ noites).</>,
    rulesTitle: "Regras de Reserva",
    rules: "Época base: min. 2 noites | Maio: min. 2 | Junho: min. 3 | Julho: min. 4 | Agosto: min. 5 | Setembro: min. 3 | Natal/Ano Novo (22 dez–6 jan): min. 3 noites.",
    previous: "Anterior",
    next: "Seguinte",
    available: "Disponível",
    occupied: "Ocupado",
    selected: "Selecionado",
    guests: "Nº Hóspedes (Máx. 12) *",
    bookingType: "Tipologia de Reserva / Evento *",
    typeStay: "Alojamento Exclusivo (Estadia Rural)",
    typeCorporate: "Evento Corporativo / Team Building",
    typeWedding: "Casamento ou Celebração Privada",
    typeRetreat: "Retiro ou Produção Fotográfica",
    summary: "Resumo da Estadia",
    nights: "noites",
    guestsWord: "hóspedes",
    includesExtra: "Inclui",
    extraGuests: "hóspedes extra",
    discountApplied: "Desconto aplicado",
    newYearBanner: "15% de desconto em reservas feitas até 31 de janeiro, para estadias em 2027 — e 25% em estadias de um mês inteiro (29+ noites)",
    newYearBannerSoon: "Em breve: 15% de desconto em reservas para estadias em 2027 — e 25% em estadias de um mês inteiro (29+ noites)",
    newYearBannerNote: "Aplicado automaticamente no total. Não é cumulativo: aplica-se só o melhor desconto (29+ noites: 25%). Eventos sob orçamento, fora da promoção.",
    newYearDiscountApplied: "Desconto Ano Novo aplicado",
    youSave: "Poupa",
    perNight: "por noite",
    nightSingular: "noite",
    subtotal: "Subtotal",
    extraSupplement: (n: number) => `Suplemento ${n} ${n === 1 ? "hóspede extra" : "hóspedes extra"}`,
    promoHintTitle: (percent: number, start: string) => `A partir de ${start}: ${percent}% de desconto`,
    promoHint: (percent: number, start: string, end: string) =>
      `Se reservar entre ${start} e ${end}, esta estadia tem ${percent}% de desconto (não cumulativo) e fica por`,
    leadConsent: "Quero receber por email um lembrete desta estadia e ofertas do Monte do Pinheirinho. Posso cancelar a qualquer momento. (Opcional — sem isto, não enviamos emails promocionais.)",
    monthlyStay: "Estadia Mensal",
    weeklyStay: "Estadia Semanal",
    estimated: "Valor Estimado",
    fullName: "Nome Completo *",
    phone: "Telemóvel *",
    language: "Idioma / Language *",
    notes: "Detalhes e Pedidos Especiais",
    notesPlaceholder: "Indique eventuais pedidos especiais...",
    terms: "Termos e Condições",
    privacy: "Política de Privacidade",
    consentBefore: "Li e aceito os ",
    consentMiddle: " e a ",
    consentAfter: ", e autorizo o tratamento dos meus dados para efeitos de gestão da reserva.",
    processing: "A Processar...",
    bookNow: "Reservar de Imediato (Pagar Sinal)",
    askInfo: "Pedir Apenas Informações",
    select: "Selecione uma opção...",
    formError: "Erro ao processar o formulário. Tente novamente.",
    successBook:
      "Reserva iniciada com sucesso! Verifique o seu email para consultar os dados de pagamento (prazo de 24h).",
    successInfo: "Pedido de informações enviado com sucesso. Entraremos em contacto brevemente.",
    acceptTerms: "Por favor, aceite os Termos e a Política de Privacidade para continuar.",
    selectDates: "Por favor, selecione as datas de check-in e check-out.",
    minStay: (n: number) => `Para o período selecionado, a estadia mínima exigida é de ${n} noites.`,
    maxGuests: "A capacidade máxima da propriedade é de 12 hóspedes.",
    submitError: "Não foi possível processar o pedido. Tente novamente.",
    emailDelay: "Pedido registado, mas houve um atraso no envio do email.",
    minStayAlert: (n: number) =>
      `As regras exigem um mínimo de ${n} noites para esta data. Modifique o check-out ou escolha outro check-in.`,
    months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
    weekdays: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
    termsHref: "/termos",
    privacyHref: "/privacidade",
  },
  en: {
    title: "Availability and nightly rates",
    intro:
      "Book direct, with no booking fees: the whole house and 6 hectares exclusively for your group of 10–12, with a private pool, from €550/night. We never rent rooms. Pick your dates on the calendar to see the total for your stay.",
    capacityTitle: "Capacity & supplements",
    capacity: <>Included for up to <strong>10 guests</strong>. Maximum <strong>12 guests</strong> (+€75/night per extra guest).</>,
    discountsTitle: "Long-stay discounts",
    discounts: <>• <strong>15% off</strong> stays of 7+ nights.<br />• <strong>25% off</strong> stays of a full month (29+ nights).</>,
    rulesTitle: "Booking rules",
    rules: "Low season: min. 2 nights | May: min. 2 | June: min. 3 | July: min. 4 | August: min. 5 | September: min. 3 | Christmas/New Year (22 Dec–6 Jan): min. 3 nights.",
    previous: "Previous",
    next: "Next",
    available: "Available",
    occupied: "Booked",
    selected: "Selected",
    guests: "Guests (max. 12) *",
    bookingType: "Booking / event type *",
    typeStay: "Exclusive holiday home (whole house)",
    typeCorporate: "Corporate event / team building",
    typeWedding: "Wedding or private celebration",
    typeRetreat: "Retreat or photo shoot",
    summary: "Stay summary",
    nights: "nights",
    guestsWord: "guests",
    includesExtra: "Includes",
    extraGuests: "extra guests",
    discountApplied: "Discount applied",
    newYearBanner: "15% off bookings made by 31 January, for stays in 2027 — and 25% off stays of a full month (29+ nights)",
    newYearBannerSoon: "Coming soon: 15% off bookings for stays in 2027 — and 25% off stays of a full month (29+ nights)",
    newYearBannerNote: "Applied automatically to the total. Discounts do not combine: only the best one applies (29+ nights: 25%). Events are quoted separately and excluded.",
    newYearDiscountApplied: "New Year discount applied",
    youSave: "You save",
    perNight: "per night",
    nightSingular: "night",
    subtotal: "Subtotal",
    extraSupplement: (n: number) => `Supplement for ${n} extra ${n === 1 ? "guest" : "guests"}`,
    promoHintTitle: (percent: number, start: string) => `From ${start}: ${percent}% off`,
    promoHint: (percent: number, start: string, end: string) =>
      `Book between ${start} and ${end} and this stay gets ${percent}% off (discounts do not combine), for a total of`,
    leadConsent: "Email me a reminder about this stay and offers from Monte do Pinheirinho. I can opt out at any time. (Optional — without this, we send no promotional email.)",
    monthlyStay: "Monthly stay",
    weeklyStay: "Weekly stay",
    estimated: "Estimated total",
    fullName: "Full name *",
    phone: "Mobile phone *",
    language: "Language / Idioma *",
    notes: "Details and special requests",
    notesPlaceholder: "Tell us about any special requests...",
    terms: "Terms & conditions",
    privacy: "Privacy policy",
    consentBefore: "I have read and accept the ",
    consentMiddle: " and the ",
    consentAfter: ", and I authorise the processing of my data to manage this booking.",
    processing: "Processing...",
    bookNow: "Book now (pay deposit)",
    askInfo: "Request information only",
    select: "Select an option...",
    formError: "Something went wrong with the form. Please try again.",
    successBook:
      "Booking started successfully! Please check your email for the payment details (within 24h).",
    successInfo: "Your enquiry has been sent successfully. We will be in touch shortly.",
    acceptTerms: "Please accept the terms and privacy policy to continue.",
    selectDates: "Please select your check-in and check-out dates.",
    minStay: (n: number) => `For the selected dates, the minimum stay is ${n} nights.`,
    maxGuests: "The house sleeps a maximum of 12 guests.",
    submitError: "We could not process your request. Please try again.",
    emailDelay: "Request saved, but the confirmation email was delayed.",
    minStayAlert: (n: number) =>
      `A minimum stay of ${n} nights applies to these dates. Please change the check-out date or choose another check-in.`,
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    termsHref: "/en/terms",
    privacyHref: "/en/privacy",
  },
};

// --- Desconto Ano Novo (promoção temporária, regras de Francisco 2026-12-22) ---
// Reservas feitas de 22 dez 2026 a 31 jan 2027 (Europe/Lisbon) para
// estadias em 2027 têm 15%; um mês inteiro (29+ noites) sobe para 25%.
// NÃO cumulativo: aplica-se só o melhor desconto. Datas/percentagens
// vêm da config editável no /admin; depois do fim da janela o banner
// desaparece e voltam os preços/descontos normais.
type Promo = SiteConfig["promo"];

function lisbonToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function isNewYearPromoWindow(lisbonDate: string, promo: Promo): boolean {
  return promo.enabled && lisbonDate >= promo.start && lisbonDate <= promo.end;
}

function isNewYearPromoSoon(lisbonDate: string, promo: Promo): boolean {
  // Anúncio antes da abertura, se a janela configurada ainda não começou
  // (com as datas atuais a promoção já está ativa, por isso não aparece).
  return promo.enabled && lisbonDate >= promo.announceFrom && lisbonDate < promo.start;
}

/**
 * Percentagem de desconto: na janela da promoção, 15% em todas as
 * estadias de 2027 e 25% em 29+ noites; fora da janela, o desconto de
 * estadia longa habitual (15% em 7+, 25% em 29+). Nunca acumula.
 * `isNewYearPromo` marca que o desconto vem da promoção
 * (para o selo/rótulo), mesmo quando coincide com o de estadia longa.
 */
function discountFor(totalNights: number, checkIn: string, lisbonDate: string, config: SiteConfig) {
  const { rules, promo } = config;
  const longStayPercent =
    totalNights >= rules.monthlyNights ? rules.monthlyPercent
    : totalNights >= rules.weeklyNights ? rules.weeklyPercent : 0;
  const inPromo =
    totalNights > 0 &&
    (promo.stayYear === 0 || checkIn.startsWith(`${promo.stayYear}-`)) &&
    isNewYearPromoWindow(lisbonDate, promo);
  const newYearPercent = inPromo
    ? totalNights >= rules.monthlyNights ? promo.monthlyPercent : promo.percent
    : 0;
  return {
    percent: Math.max(longStayPercent, newYearPercent),
    isNewYearPromo: inPromo,
  };
}

function formatPromoDate(iso: string, locale: "pt" | "en"): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  const monthsPt = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return locale === "pt"
    ? `${day} de ${monthsPt[month - 1]} de ${year}`
    : `${day} ${monthsEn[month - 1]} ${year}`;
}

function formatEUR(value: number, locale: "pt" | "en"): string {
  return new Intl.NumberFormat(locale === "pt" ? "pt-PT" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

export default function ReservasClient({ initialYear, initialMonth, initialToday, locale = "pt", config = DEFAULT_CONFIG }: ReservasClientProps) {
  const t = STRINGS[locale];
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; text: string }>({ type: null, text: "" });
  
  const [occupiedDates, setOccupiedDates] = useState<string[]>([]);
  // Mês inicial vindo do servidor (página dinâmica): o HTML servido
  // mostra sempre o mês atual real e coincide com a hidratação.
  const [currentMonth, setCurrentMonth] = useState(() => new Date(initialYear, initialMonth, 1));
  
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [bookingType, setBookingType] = useState("Alojamento Exclusivo");
  const [language, setLanguage] = useState<string>(locale);
  const [guests, setGuests] = useState(2);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadConsent, setLeadConsent] = useState(false);
  const leadSentRef = useRef<string>("");
  const formStartedRef = useRef(false);
  // Data atual em Europe/Lisbon (arranca com a do servidor e atualiza no
  // cliente), para o banner e a promoção desligarem sozinhos a 1 fev 2027
  // mesmo com a página aberta.
  const [lisbonDate, setLisbonDate] = useState(initialToday);

  useEffect(() => {
    const update = () => setLisbonDate(lisbonToday());
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  // Tracking sem dados pessoais (Vercel Analytics, já ativo no site):
  // visita à página de reservas. Início de formulário e submissão são
  // registados nos handlers abaixo.
  useEffect(() => {
    track("reservas_view", { locale });
  }, [locale]);

  const markFormStart = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      track("reservas_form_start", { locale });
    }
  };

  // Lead abandonado: só com consentimento explícito (checkbox opcional),
  // email válido e datas escolhidas. Sem consentimento, nada é guardado
  // nem enviado. Uma vez por combinação email+datas nesta sessão.
  useEffect(() => {
    const email = leadEmail.trim().toLowerCase();
    if (!leadConsent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    if (bookingType !== "Alojamento Exclusivo" || !checkIn || !checkOut || checkIn >= checkOut) return;
    const key = `${email}|${checkIn}|${checkOut}`;
    if (leadSentRef.current === key) return;
    const id = setTimeout(() => {
      leadSentRef.current = key;
      fetch("/api/lead-abandonado", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName.trim(),
          email,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          language: locale,
          consent: true,
        }),
        keepalive: true,
      })
        .then(() => track("reservas_lead_captured", { locale }))
        .catch(() => {});
    }, 2500);
    return () => clearTimeout(id);
  }, [leadConsent, leadEmail, leadName, bookingType, checkIn, checkOut, guests, locale]);

  // Carregar bloqueios (Supabase + Buffer Limpeza 2 dias)
  useEffect(() => {
    async function fetchBookings() {
      const { data, error } = await supabase
        .from("booking_requests")
        .select("check_in, check_out, status")
        .in("status", ["confirmado", "pendente", "externo"]);

      if (!error && data) {
        let dates: string[] = [];
        data.forEach((booking) => {
          let start = new Date(booking.check_in);
          let end = new Date(booking.check_out);
          end.setDate(end.getDate() + 2); // Buffer de 2 dias
          
          while (start < end) {
            dates.push(start.toISOString().split("T")[0]);
            start.setDate(start.getDate() + 1);
          }
        });
        setOccupiedDates(dates);
      }
    }
    fetchBookings();
  }, []);

  const season = (key: string) =>
    config.seasons.find((x) => x.key === key) ?? DEFAULT_CONFIG.seasons.find((x) => x.key === key)!;
  const getNightPricing = (dateStr: string) => {
    const d = new Date(dateStr);
    const m = d.getMonth() + 1;
    const day = d.getDate();
    if ((m === 12 && day >= 22) || (m === 1 && day <= 6)) return season("natal");
    if (m === 5) return season("maio");
    if (m === 6) return season("junho");
    if (m === 7) return season("julho");
    if (m === 8) return season("agosto");
    if (m === 9) return season("setembro");
    return season("base");
  };

  let baseNightlyTotal = 0;
  let totalNights = 0;
  let requiredMinStay = 2;
  // Noites agrupadas por preço (a estadia pode atravessar épocas),
  // para o resumo mostrar "550 € × 6 noites" linha a linha.
  const nightRateGroups = new Map<number, number>();

  if (checkIn && checkOut && checkIn < checkOut) {
    let curr = new Date(checkIn);
    const end = new Date(checkOut);
    const checkInRule = getNightPricing(checkIn);
    requiredMinStay = checkInRule.minStay;

    while (curr < end) {
      const dateStr = curr.toISOString().split("T")[0];
      const rate = getNightPricing(dateStr);
      baseNightlyTotal += rate.price;
      nightRateGroups.set(rate.price, (nightRateGroups.get(rate.price) ?? 0) + 1);
      totalNights++;
      curr.setDate(curr.getDate() + 1);
    }
  }

  const extraGuests = Math.max(0, guests - config.rules.includedGuests);
  const extraGuestsFee = extraGuests * config.rules.extraGuestFee * totalNights;
  const subtotal = baseNightlyTotal + extraGuestsFee;

  // Melhor desconto entre Ano Novo e estadia longa, sem acumular.
  // Incide sobre o subtotal completo (inclui suplemento 11.º/12.º hóspede).
  const { percent: discountPercent, isNewYearPromo: isNewYearPromoApplied } = discountFor(
    totalNights,
    checkIn,
    lisbonDate,
    config
  );
  const discountAmount = subtotal * (discountPercent / 100);

  const totalPrice = Math.round((subtotal - discountAmount) * 100) / 100;

  // Antes da janela da promoção (se as datas configuradas ainda não
  // começaram): mostrar quanto esta estadia ficaria reservando na
  // janela, sem aplicar desconto já. Só quando é mesmo melhor do que
  // o desconto atual. Com as datas atuais a promoção já está ativa e
  // esta caixa não aparece — o desconto entra logo no resumo acima.
  const promoSoonPercent =
    totalNights > 0 &&
    (config.promo.stayYear === 0 || checkIn.startsWith(`${config.promo.stayYear}-`)) &&
    isNewYearPromoSoon(lisbonDate, config.promo)
      ? totalNights >= config.rules.monthlyNights
        ? config.promo.monthlyPercent
        : config.promo.percent
      : 0;
  const showPromoHint = promoSoonPercent > discountPercent;
  const promoSoonTotal = Math.round(subtotal * (1 - promoSoonPercent / 100) * 100) / 100;
  const promoSoonSaving = Math.round((totalPrice - promoSoonTotal) * 100) / 100;

  const handleActionSubmit = async (actionType: 'reservar' | 'informacao', e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, text: "" });

    const form = e.currentTarget.form;
    if (!form) {
      setStatus({ type: "error", text: t.formError });
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(form);
    
    // 1. O TIPO DE DEFESA HONEYPOT
    const honeypot = formData.get("website");
    if (honeypot) {
      const successText = actionType === 'reservar' ? t.successBook : t.successInfo;
      setStatus({ type: "success", text: successText });
      form.reset();
      setIsSubmitting(false);
      return;
    }

    const name = formData.get("name") as string;
    const notes = formData.get("notes") as string;

    // 2. VALIDAÇÃO LÓGICA (Anti-Gibberish Spam)
    const isGibberish = (text: string) => text && text.length > 15 && !text.includes(" ");
    if (isGibberish(name) || isGibberish(notes)) {
      const successText = actionType === 'reservar' ? t.successBook : t.successInfo;
      setStatus({ type: "success", text: successText });
      form.reset();
      setIsSubmitting(false);
      return;
    }

    if (!formData.get("rgpd")) {
      setStatus({ type: "error", text: t.acceptTerms });
      setIsSubmitting(false);
      return;
    }

    if (bookingType === "Alojamento Exclusivo" && (!checkIn || !checkOut || checkIn >= checkOut)) {
      setStatus({ type: "error", text: t.selectDates });
      setIsSubmitting(false);
      return;
    }

    if (bookingType === "Alojamento Exclusivo" && totalNights < requiredMinStay) {
      setStatus({ type: "error", text: t.minStay(requiredMinStay) });
      setIsSubmitting(false);
      return;
    }

    if (guests > config.rules.maxGuests) {
      setStatus({ type: "error", text: t.maxGuests });
      setIsSubmitting(false);
      return;
    }

    // Recalcular no momento da submissão, com a data de Lisboa desse
    // instante: o total guardado e o do email levam o desconto certo
    // mesmo se o prazo da promoção terminar com a página aberta.
    const submitLisbonDate = lisbonToday();
    setLisbonDate(submitLisbonDate);
    const isStay = bookingType === "Alojamento Exclusivo";
    const { percent: submitDiscountPercent, isNewYearPromo: submitIsPromo } = isStay
      ? discountFor(totalNights, checkIn, submitLisbonDate, config)
      : { percent: 0, isNewYearPromo: false };
    const submitDiscountAmount = Math.round(subtotal * (submitDiscountPercent / 100) * 100) / 100;
    const submitTotalPrice =
      Math.round((subtotal - submitDiscountAmount) * 100) / 100;
    // Registar o desconto aplicado no pedido guardado (booking_requests
    // não tem colunas de desconto): linha estruturada nas notas, sem
    // apagar o que o hóspede escreveu. Total guardado = total com desconto.
    const discountLabel = !isStay || submitDiscountPercent === 0
      ? ""
      : submitIsPromo
        ? `Desconto Ano Novo ${submitDiscountPercent}%`
        : `Desconto estadia longa ${submitDiscountPercent}%`;
    const notesWithDiscount = discountLabel
      ? `${notes ? notes + "\n" : ""}[${discountLabel} | subtotal ${subtotal}€ | poupança ${submitDiscountAmount}€ | total ${submitTotalPrice}€]`
      : notes;

    const bookingData = {
      name: name,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      booking_type: bookingType,
      language: language,
      check_in: checkIn || null,
      check_out: checkOut || null,
      guests: guests,
      notes: notesWithDiscount,
      total_price: bookingType === "Alojamento Exclusivo" ? submitTotalPrice : 0,
      action_type: actionType,
      status: actionType === 'reservar' ? 'pendente_pagamento' : 'pendente'
    };

    const { error } = await supabase.from("booking_requests").insert([bookingData]);

    if (error) {
      setStatus({ type: "error", text: t.submitError });
      setIsSubmitting(false);
      return;
    } 
    
    try {
      await fetch('/api/send-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...bookingData, totalPrice: submitTotalPrice, discountPercent: submitDiscountPercent, discountLabel, discountAmount: submitDiscountAmount, subtotal, extraGuestsFee, totalNights }),
      });
      
      track("reservas_submitted", { locale, action: actionType, discountPercent: submitDiscountPercent });
      const successText = actionType === 'reservar' ? t.successBook : t.successInfo;

      setStatus({ type: "success", text: successText });
      form.reset();
      setCheckIn("");
      setCheckOut("");
      setGuests(2);
    } catch (err) {
      setStatus({ type: "error", text: t.emailDelay });
    }

    setIsSubmitting(false);
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = initialToday;

  const monthNames = t.months;

  const handleDateClick = (dateStr: string) => {
    if (occupiedDates.includes(dateStr) || dateStr < todayStr) return;

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(dateStr);
      setCheckOut("");
    } else if (checkIn && !checkOut) {
      if (dateStr < checkIn) {
        setCheckIn(dateStr);
      } else {
        const rule = getNightPricing(checkIn);
        const tempStart = new Date(checkIn);
        const tempEnd = new Date(dateStr);
        const diffTime = Math.abs(tempEnd.getTime() - tempStart.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < rule.minStay) {
          alert(t.minStayAlert(rule.minStay));
          return;
        }

        setCheckOut(dateStr);
      }
    }
  };

  return (
    <div className="flex flex-col w-full bg-stone-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-14 w-full">
        <div className="text-center mb-6 md:mb-10">
          <h1 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest text-[#084063] mb-3">
            {t.title}
          </h1>
          <p className="text-stone-600 font-light text-xs sm:text-sm tracking-wide max-w-xl mx-auto">
            {locale === "pt" ? config.texts.reservasIntroPt : config.texts.reservasIntroEn}
          </p>
        </div>

        {/* BANNER DESCONTO ANO NOVO: ativo de 22 dez 2026 a 31 jan 2027 (datas da config) */}
        {(isNewYearPromoWindow(lisbonDate, config.promo) || isNewYearPromoSoon(lisbonDate, config.promo)) && (
          <div className="bg-[#084063] text-white text-center px-4 py-3 sm:py-4 mb-5 md:mb-8">
            <p className="text-xs sm:text-sm font-medium tracking-wide">
              {isNewYearPromoWindow(lisbonDate, config.promo)
                ? locale === "pt" ? config.promo.bannerPt : config.promo.bannerEn
                : locale === "pt" ? config.promo.bannerSoonPt : config.promo.bannerSoonEn}
            </p>
            <p className="text-[11px] sm:text-xs font-light opacity-80 mt-1">{locale === "pt" ? config.promo.notePt : config.promo.noteEn}</p>
          </div>
        )}

        {/* CAIXA DE REGRAS VISÍVEIS */}
        <div className="bg-white p-4 sm:p-6 border border-stone-200 mb-5 md:mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-xs text-stone-600 font-light shadow-xs">
          <div className="border-b md:border-b-0 md:border-r border-stone-100 pb-4 md:pb-0 md:pr-4">
            <p className="font-medium uppercase tracking-widest text-[#084063] mb-1">{t.capacityTitle}</p>
            <p>{t.capacity}</p>
          </div>
          <div className="border-b md:border-b-0 md:border-r border-stone-100 pb-4 md:pb-0 md:pr-4">
            <p className="font-medium uppercase tracking-widest text-[#084063] mb-1">{t.discountsTitle}</p>
            <p>{t.discounts}</p>
          </div>
          <div>
            <p className="font-medium uppercase tracking-widest text-[#084063] mb-1">{t.rulesTitle}</p>
            <p>{t.rules}</p>
          </div>
        </div>

        {/* CALENDÁRIO VISUAL OTIMIZADO MOBILE */}
        <div className="bg-white p-3 sm:p-8 md:p-10 shadow-sm border border-stone-200 mb-5 md:mb-10">
          <div className="flex flex-row justify-between items-center gap-3 mb-4 md:mb-8">
            <h2 className="text-base sm:text-lg font-light uppercase tracking-wider text-[#084063]">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-2 w-full sm:w-auto justify-center">
              <button 
                type="button" 
                onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
                className="min-h-11 px-3 sm:px-4 py-2 border border-stone-200 text-[11px] sm:text-xs uppercase tracking-widest hover:bg-stone-50 transition-colors"
              >
                {t.previous}
              </button>
              <button 
                type="button" 
                onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
                className="min-h-11 px-3 sm:px-4 py-2 border border-stone-200 text-[11px] sm:text-xs uppercase tracking-widest hover:bg-stone-50 transition-colors"
              >
                {t.next}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-6 mb-4 md:mb-6 text-xs text-stone-600 font-light justify-center sm:justify-start">
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-white border border-stone-300"></span> {t.available}</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-red-500"></span> {t.occupied}</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#084063]"></span> {t.selected}</div>
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[10px] sm:text-xs uppercase tracking-widest text-stone-600 font-medium mb-3">
            {t.weekdays.map((day) => (<div key={day}>{day}</div>))}
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
              <div key={`empty-${index}`} className="h-12 sm:h-16 md:h-20 bg-transparent"></div>
            ))}

            {Array.from({ length: daysInMonth }).map((_, index) => {
              const dayNum = index + 1;
              const formattedDay = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
              const formattedMonth = (month + 1) < 10 ? `0${month + 1}` : `${month + 1}`;
              const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

              const isOccupied = occupiedDates.includes(dateStr);
              const isPast = dateStr < todayStr;
              const isSelected = dateStr === checkIn || dateStr === checkOut;
              const isInRange = checkIn && checkOut && dateStr > checkIn && dateStr < checkOut;

              let bgColor = "bg-white text-[#084063] border-stone-200 hover:border-[#084063]";
              if (isPast || isOccupied) {
                bgColor = isOccupied ? "bg-red-500 text-white border-red-500 cursor-not-allowed opacity-90" : "bg-stone-100 text-stone-600 border-stone-200 cursor-not-allowed";
              } else if (isSelected) {
                bgColor = "bg-[#084063] text-white border-[#084063] font-medium";
              } else if (isInRange) {
                bgColor = "bg-stone-100 text-[#084063] border-stone-300";
              }

              const dayRate = getNightPricing(dateStr);

              return (
                <button
                  key={dateStr}
                  type="button"
                  disabled={isPast || isOccupied}
                  onClick={() => handleDateClick(dateStr)}
                  className={`h-12 sm:h-16 md:h-20 border flex flex-col items-center justify-center sm:justify-between p-1 sm:p-2 text-xs transition-all ${bgColor}`}
                >
                  <span className="font-medium text-xs sm:text-sm">{dayNum}</span>
                  {!isPast && !isOccupied && (
                    <span className="text-[8px] sm:text-[10px] opacity-75 mt-auto block">{dayRate.price}€</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* FORMULÁRIO RESPONSIVO COM DROPDOWNS CUSTOMIZADOS */}
        <div className="bg-white p-4 sm:p-8 md:p-12 shadow-sm border border-stone-200 relative">
          
          {/* HONEYPOT FIELD NO FORMULÁRIO GERAL (Impede submissão pelo enter se focado) */}
          <form className="space-y-5 sm:space-y-8" onFocus={markFormStart}>
            <div className="absolute opacity-0 -z-50 h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-6 pb-5 sm:pb-8 border-b border-stone-100">
              <div>
                <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Check-in *</label>
                <input 
                  required 
                  type="date" 
                  value={checkIn} 
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white text-stone-600 text-sm sm:text-base rounded-none" 
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Check-out *</label>
                <input 
                  required 
                  type="date" 
                  value={checkOut} 
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white text-stone-600 text-sm sm:text-base rounded-none" 
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="guests" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.guests}</label>
                <input 
                  required 
                  type="number" 
                  min="1" 
                  max="12"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] text-sm sm:text-base rounded-none" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 pb-5 sm:pb-8 border-b border-stone-100">
              
              <div className="md:col-span-2 relative z-20">
                <CustomSelect 
                  label={t.bookingType}
                  placeholder={t.select}
                  name="booking_type"
                  value={bookingType}
                  onChange={setBookingType}
                  options={[
                    { value: "Alojamento Exclusivo", label: t.typeStay },
                    { value: "Evento Corporativo / Team Building", label: t.typeCorporate },
                    { value: "Casamento ou Celebração Privada", label: t.typeWedding },
                    { value: "Retiro ou Produção Fotográfica", label: t.typeRetreat }
                  ]}
                />
              </div>

              {/* Caixa de Resumo de Preço Dinâmico — estilo Booking:
                  preço/noite × noites, suplemento, subtotal, desconto
                  com poupança, total em destaque e preço antes riscado
                  a vermelho quando há desconto. */}
              {bookingType === "Alojamento Exclusivo" && checkIn && checkOut && checkIn < checkOut && (
                <div className="md:col-span-2 bg-stone-50 p-5 sm:p-6 border border-stone-200 relative z-0">
                  <p className="text-xs uppercase tracking-widest text-stone-600 mb-1">{t.summary}</p>
                  <p className="text-sm font-medium text-[#084063] mb-4">
                    {totalNights} {t.nights} ({guests} {t.guestsWord})
                  </p>
                  <dl className="text-sm font-light text-stone-700 space-y-2">
                    {[...nightRateGroups.entries()].map(([price, count]) => (
                      <div key={price} className="flex justify-between gap-4">
                        <dt>
                          {formatEUR(price, locale)} {t.perNight} × {count}{" "}
                          {count === 1 ? t.nightSingular : t.nights}
                        </dt>
                        <dd className="whitespace-nowrap">{formatEUR(price * count, locale)}</dd>
                      </div>
                    ))}
                    {extraGuests > 0 && (
                      <div className="flex justify-between gap-4">
                        <dt>
                          {t.extraSupplement(extraGuests)} ({formatEUR(config.rules.extraGuestFee, locale)} × {extraGuests} × {totalNights}{" "}
                          {t.nights})
                        </dt>
                        <dd className="whitespace-nowrap">{formatEUR(extraGuestsFee, locale)}</dd>
                      </div>
                    )}
                    {(extraGuests > 0 || discountPercent > 0) && (
                      <div className="flex justify-between gap-4 pt-2 border-t border-stone-200">
                        <dt>{t.subtotal}</dt>
                        <dd className="whitespace-nowrap">{formatEUR(subtotal, locale)}</dd>
                      </div>
                    )}
                    {discountPercent > 0 && (
                      <div className="flex justify-between gap-4 text-green-700 font-medium">
                        <dt>
                          {isNewYearPromoApplied
                            ? `${t.newYearDiscountApplied}: −${discountPercent}%`
                            : `${t.discountApplied}: −${discountPercent}% (${totalNights >= config.rules.monthlyNights ? t.monthlyStay : t.weeklyStay})`}
                          {" · "}
                          {t.youSave} {formatEUR(Math.round(discountAmount * 100) / 100, locale)}
                        </dt>
                        <dd className="whitespace-nowrap">
                          −{formatEUR(Math.round(discountAmount * 100) / 100, locale)}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="flex flex-wrap justify-between items-end gap-2 mt-4 pt-4 border-t border-stone-200">
                    <p className="text-xs uppercase tracking-widest text-stone-600">{t.estimated}</p>
                    <p className="text-right">
                      {discountPercent > 0 && (
                        <span className="text-sm font-light text-red-600 line-through decoration-red-600 mr-3">
                          {formatEUR(subtotal, locale)}
                        </span>
                      )}
                      <span className="text-2xl font-light text-[#084063]">
                        {formatEUR(totalPrice, locale)}
                      </span>
                    </p>
                  </div>
                  {showPromoHint && (
                    <div className="mt-4 bg-[#084063]/5 border border-[#084063]/20 px-4 py-3">
                      <p className="text-xs font-medium uppercase tracking-widest text-[#084063] mb-1">
                        {t.promoHintTitle(promoSoonPercent, formatPromoDate(config.promo.start, locale))}
                      </p>
                      <p className="text-sm font-light text-stone-700">
                        {t.promoHint(promoSoonPercent, formatPromoDate(config.promo.start, locale), formatPromoDate(config.promo.end, locale))}{" "}
                        <span className="line-through decoration-red-600 text-red-600">
                          {formatEUR(totalPrice, locale)}
                        </span>{" "}
                        <strong className="font-medium text-[#084063]">
                          {formatEUR(promoSoonTotal, locale)}
                        </strong>{" "}
                        ({t.youSave} {formatEUR(promoSoonSaving, locale)})
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="relative z-0">
                <label htmlFor="name" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.fullName}</label>
                <input required type="text" id="name" name="name" value={leadName} onChange={(e) => setLeadName(e.target.value)} className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] text-sm sm:text-base rounded-none" />
              </div>
              <div className="relative z-0">
                <label htmlFor="email" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Email *</label>
                <input required type="email" id="email" name="email" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] text-sm sm:text-base rounded-none" />
              </div>
              <div className="relative z-0">
                <label htmlFor="phone" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.phone}</label>
                <input required type="tel" id="phone" name="phone" className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] text-sm sm:text-base rounded-none" />
              </div>
              
              <div className="relative z-10">
                <CustomSelect 
                  label={t.language}
                  placeholder={t.select}
                  name="language"
                  value={language}
                  onChange={setLanguage}
                  options={[
                    { value: "pt", label: "Português (PT)" },
                    { value: "en", label: "English (EN)" }
                  ]}
                />
              </div>

              <div className="md:col-span-2 relative z-0">
                <label htmlFor="notes" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.notes}</label>
                <textarea id="notes" name="notes" rows={3} placeholder={t.notesPlaceholder} className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] resize-none text-sm sm:text-base rounded-none"></textarea>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <input type="checkbox" id="lead-consent" checked={leadConsent} onChange={(e) => setLeadConsent(e.target.checked)} className="mt-1 h-4 w-4 border-stone-300 text-[#084063] focus:ring-[#084063]" />
              <label htmlFor="lead-consent" className="text-xs sm:text-sm font-light text-stone-600 leading-relaxed mt-0.5">
                {t.leadConsent}
              </label>
            </div>

            <div className="flex items-start gap-3">
              <input type="checkbox" id="rgpd" name="rgpd" required className="mt-1 h-4 w-4 border-stone-300 text-[#084063] focus:ring-[#084063]" />
              <label htmlFor="rgpd" className="text-xs sm:text-sm font-light text-stone-600 leading-relaxed mt-0.5">
                {t.consentBefore}<Link href={t.termsHref} className="underline hover:text-[#084063] transition-colors">{t.terms}</Link>{t.consentMiddle}<Link href={t.privacyHref} className="underline hover:text-[#084063] transition-colors">{t.privacy}</Link>{t.consentAfter}
              </label>
            </div>

            {status.text && (
              <div className={`p-4 text-sm font-light text-center ${status.type === "success" ? "bg-green-50 text-green-900 border border-green-200" : "bg-red-50 text-red-900 border border-red-200"}`}>
                {status.text}
              </div>
            )}

            {/* BOTÕES DE DUPLA AÇÃO OTIMIZADOS MOBILE */}
            <div className="pt-2 md:pt-4 flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <button 
                type="button"
                disabled={isSubmitting}
                onClick={(e) => handleActionSubmit('reservar', e)}
                className="w-full sm:w-auto px-8 sm:px-10 py-3.5 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 disabled:opacity-70 transition-opacity"
              >
                {isSubmitting ? t.processing : t.bookNow}
              </button>
              <button 
                type="button"
                disabled={isSubmitting}
                onClick={(e) => handleActionSubmit('informacao', e)}
                className="w-full sm:w-auto px-8 sm:px-10 py-3.5 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white disabled:opacity-70 transition-colors"
              >
                {isSubmitting ? t.processing : t.askInfo}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}