"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

const STRINGS = {
  pt: {
    title: "Contactos e como chegar",
    intro:
      "Casa de campo em Foros do Malhão, Santiago do Cacém — a 15 minutos da vila, 20 minutos das praias de Porto Covo, 25 de Vila Nova de Milfontes e cerca de 1h30 de Lisboa. Fale connosco para estadias, casamentos e eventos.",
    address: "Morada",
    emailPhones: "Email e telefones",
    formTitle: "Envie uma mensagem",
    name: "Nome *",
    phone: "Telemóvel",
    guests: "Hóspedes (Máx 12)",
    message: "Mensagem *",
    consent:
      "Autorizo o tratamento dos meus dados para efeitos de resposta ao meu pedido de contacto, de acordo com o RGPD.",
    sending: "A Enviar...",
    send: "Enviar Pedido",
    success: "Mensagem enviada com sucesso. Verifique o seu email e entraremos em contacto brevemente.",
    tooManyGuests:
      "A capacidade máxima da propriedade é de 12 hóspedes. Para eventos de maior dimensão, por favor especifique na mensagem com hóspedes definidos a 12.",
    acceptPrivacy: "Por favor, aceite a política de privacidade para continuar.",
    saveError: "Ocorreu um erro ao guardar o pedido. Por favor, tente novamente.",
    emailDelay: "Mensagem guardada, mas houve um atraso no envio do email de notificação.",
    mapTitle: "Mapa de Localização do Monte do Pinheirinho",
    mapLang: "pt-PT",
  },
  en: {
    title: "Contact us and how to get here",
    intro:
      "Our holiday home is in Foros do Malhão, Santiago do Cacém — 15 minutes from the town, 20 minutes from the beaches of Porto Covo, 25 from Vila Nova de Milfontes and about 1h30 from Lisbon. Talk to us about stays, weddings and events.",
    address: "Address",
    emailPhones: "Email and phone",
    formTitle: "Send us a message",
    name: "Name *",
    phone: "Mobile phone",
    guests: "Guests (max. 12)",
    message: "Message *",
    consent:
      "I authorise the processing of my data so you can reply to my enquiry, in accordance with the GDPR.",
    sending: "Sending...",
    send: "Send enquiry",
    success: "Message sent successfully. Please check your email — we will be in touch shortly.",
    tooManyGuests:
      "The house sleeps a maximum of 12 guests. For larger events, please set guests to 12 and tell us more in your message.",
    acceptPrivacy: "Please accept the privacy policy to continue.",
    saveError: "Something went wrong saving your enquiry. Please try again.",
    emailDelay: "Message saved, but the notification email was delayed.",
    mapTitle: "Map showing the location of Monte do Pinheirinho",
    mapLang: "en-GB",
  },
};

export default function ContactosClient({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const t = STRINGS[locale];
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error" | null; text: string }>({ type: null, text: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: null, text: "" });

    const formData = new FormData(e.currentTarget);
    
    // 1. O TIPO DE DEFESA HONEYPOT: Se o campo oculto for preenchido, é um bot.
    const honeypot = formData.get("website");
    if (honeypot) {
      // Simula sucesso para enganar o bot e fazê-lo ir embora
      setStatusMessage({ type: "success", text: t.success });
      (e.target as HTMLFormElement).reset();
      setIsSubmitting(false);
      return;
    }

    const name = formData.get("name") as string;
    const message = formData.get("message") as string;
    const guests = parseInt(formData.get("guests") as string) || 0;

    // 2. VALIDAÇÃO LÓGICA RESTRITA (Lotação e Padrões de Bot)
    if (guests > 12) {
      setStatusMessage({ type: "error", text: t.tooManyGuests });
      setIsSubmitting(false);
      return;
    }

    // Se o nome ou a mensagem tiverem palavras enormes sem espaços, é spam provado.
    const isGibberish = (text: string) => text.length > 15 && !text.includes(" ");
    if (isGibberish(name) || isGibberish(message)) {
       // Simula sucesso para despistar o bot
      setStatusMessage({ type: "success", text: t.success });
      (e.target as HTMLFormElement).reset();
      setIsSubmitting(false);
      return;
    }

    // Validação RGPD
    if (!formData.get("rgpd")) {
      setStatusMessage({ type: "error", text: t.acceptPrivacy });
      setIsSubmitting(false);
      return;
    }

    const contactData = {
      name: name,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      guests: guests,
      message: message,
    };

    // Inserir na tabela do Supabase
    const { error } = await supabase.from("contacts").insert([contactData]);

    if (error) {
      setStatusMessage({ type: "error", text: t.saveError });
      setIsSubmitting(false);
      return;
    }

    // Disparar emails via API do Resend
    try {
      await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData),
      });

      setStatusMessage({ type: "success", text: t.success });
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatusMessage({ type: "error", text: t.emailDelay });
    }

    setIsSubmitting(false);
  };

  const lat = "37.9011002";
  const lng = "-8.5109246";
  const coordsQuery = `${lat},${lng}`;

  return (
    <div className="flex flex-col w-full bg-white text-[#084063] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 py-8 md:py-16 w-full">
        
        {/* Bloco de Informação e Mapa */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-4 md:mb-8">{t.title}</h1>
            <p className="text-stone-600 font-light text-[15px] md:text-base leading-relaxed mb-6 md:mb-10">
              {t.intro}
            </p>
            <div className="mb-6 md:mb-10 space-y-5 md:space-y-8 font-light">
              <div>
                <p className="font-medium uppercase tracking-widest text-xs mb-2">{t.address}</p>
                <p className="text-stone-600">Monte do Pinheirinho<br />Foros do Malhão<br />7540-401 Santiago do Cacém, Portugal</p>
              </div>
              <div>
                <p className="font-medium uppercase tracking-widest text-xs mb-2">{t.emailPhones}</p>
                <p className="text-stone-600">
                  <a href="mailto:montedopinheirinho@gmail.com" className="hover:text-[#084063] underline underline-offset-4">montedopinheirinho@gmail.com</a>
                  <br />
                  <a href="tel:+351910907432" className="hover:text-[#084063]">+351 910 907 432</a>
                  {" · "}
                  <a href="tel:+351919435664" className="hover:text-[#084063]">+351 919 435 664</a>
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="w-full h-64 md:h-80 mb-4 md:mb-6 relative border border-stone-200 bg-stone-100">
              <iframe 
                src={`https://maps.google.com/maps?q=${lat},${lng}&hl=${t.mapLang}&z=16&output=embed`}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title={t.mapTitle}
              ></iframe>
            </div>
            
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              <a href={`https://maps.google.com/?q=${coordsQuery}`} target="_blank" rel="noreferrer" className="border border-[#084063] text-[#084063] py-3 px-1 text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-center hover:bg-[#084063] hover:text-white transition-colors">Google Maps</a>
              <a href={`http://maps.apple.com/?q=${coordsQuery}`} target="_blank" rel="noreferrer" className="border border-[#084063] text-[#084063] py-3 px-1 text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-center hover:bg-[#084063] hover:text-white transition-colors">Apple Maps</a>
              <a href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`} target="_blank" rel="noreferrer" className="border border-[#084063] text-[#084063] py-3 px-1 text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-center hover:bg-[#084063] hover:text-white transition-colors">Waze</a>
            </div>
          </div>
        </div>

        {/* Formulário */}
        <div className="bg-stone-50 p-5 sm:p-8 md:p-12 border border-stone-200 flex flex-col justify-center relative">
          <h2 className="text-xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-5 md:mb-8">{t.formTitle}</h2>
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            
            {/* HONEYPOT FIELD - Visivelmente escondido, mas tentador para os bots */}
            <div className="absolute opacity-0 -z-50 h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.name}</label>
                <input required type="text" id="name" name="name" className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white transition-colors" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">Email *</label>
                <input required type="email" id="email" name="email" className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white transition-colors" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.phone}</label>
                <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white transition-colors" />
              </div>
              <div>
                <label htmlFor="guests" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.guests}</label>
                <input type="number" min="1" max="12" id="guests" name="guests" className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white transition-colors" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-widest font-medium text-[#084063] mb-2">{t.message}</label>
              <textarea required id="message" name="message" rows={4} className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#084063] bg-white transition-colors resize-none"></textarea>
            </div>

            {/* Checkbox RGPD OBRIGATÓRIA */}
            <div className="flex items-start gap-3">
              <input type="checkbox" id="rgpd-contact" name="rgpd" required className="mt-1 h-4 w-4 border-stone-300 text-[#084063] focus:ring-[#084063]" />
              <label htmlFor="rgpd-contact" className="text-xs font-light text-stone-600 leading-relaxed mt-0.5">
                {t.consent}
              </label>
            </div>

            {statusMessage.text && (
              <div className={`p-4 text-sm font-light ${statusMessage.type === "success" ? "bg-green-50 text-green-900 border border-green-200" : "bg-red-50 text-red-900 border border-red-200"}`}>
                {statusMessage.text}
              </div>
            )}
            
            <button type="submit" disabled={isSubmitting} className="w-full px-8 py-3.5 md:py-4 bg-[#084063] text-white text-sm tracking-widest uppercase hover:opacity-90 transition-opacity disabled:opacity-70">
              {isSubmitting ? t.sending : t.send}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}