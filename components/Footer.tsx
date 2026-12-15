"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath } from "../lib/i18n";
import EpicoSeal from "./EpicoSeal";

export default function Footer() {
  const pathname = usePathname() ?? "/";
  const en = localeFromPath(pathname) === "en";
  const t = en
    ? {
        blurb:
          "Exclusive holiday home with a private pool in Santiago do Cacém, between the Alentejo countryside and the beaches of Porto Covo and Vila Nova de Milfontes. Foros do Malhão, 7540-401 Santiago do Cacém.",
        follow: "Follow us",
        links: "Quick links",
        legal: "Legal & support",
        terms: "Terms & conditions",
        privacy: "Privacy policy",
        complaints: "Electronic complaints book",
        email: "Direct email",
        phones: "Phone lines",
        rights: "All rights reserved.",
        al: "Local accommodation licence",
        nav: [
          { href: "/en/the-house", label: "The House" },
          { href: "/en/events", label: "Events" },
          { href: "/en/region", label: "Region" },
          { href: "/en/contact", label: "Contact" },
          { href: "/en/book", label: "Book direct" },
        ],
        termsHref: "/en/terms",
        privacyHref: "/en/privacy",
      }
    : {
        blurb:
          "Casa de campo exclusiva com piscina privada em Santiago do Cacém, entre o campo alentejano e as praias de Porto Covo e Vila Nova de Milfontes. Foros do Malhão, 7540-401 Santiago do Cacém.",
        follow: "Siga-nos",
        links: "Links Úteis",
        legal: "Legal & Apoio",
        terms: "Termos e Condições",
        privacy: "Política de Privacidade",
        complaints: "Livro de Reclamações Eletrónico",
        email: "Email Direto",
        phones: "Linhas de Apoio",
        rights: "Todos os direitos reservados.",
        al: "Registo AL",
        nav: [
          { href: "/o-monte", label: "O Monte" },
          { href: "/eventos", label: "Eventos" },
          { href: "/regiao", label: "Região" },
          { href: "/contactos", label: "Contactos" },
          { href: "/reservas", label: "Reservas" },
        ],
        termsHref: "/termos",
        privacyHref: "/privacidade",
      };

  return (
    <footer className="bg-[#084063] text-white/70 py-10 md:py-16 text-sm mt-auto w-full font-light">
      <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 md:gap-12">
        
        {/* Coluna 1: Manifesto e Redes Sociais */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-white text-base md:text-lg font-light tracking-[0.12em] md:tracking-widest uppercase mb-3 md:mb-6">Monte do Pinheirinho</h3>
          <p className="max-w-md md:max-w-xs leading-relaxed mb-5 md:mb-8">
            {t.blurb}
          </p>
          
          <div>
            <p className="text-[10px] tracking-widest uppercase text-white/70 mb-3">{t.follow}</p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/montedopinheirinho/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-xs uppercase tracking-widest">
                Instagram
              </a>
              <span className="text-white/30">|</span>
              <a href="https://www.facebook.com/montedopinheirinho/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-xs uppercase tracking-widest">
                Facebook
              </a>
            </div>
          </div>

          {/* Selo do parceiro de eventos */}
          <div className="mt-6 md:mt-8">
            <EpicoSeal locale={en ? "en" : "pt"} />
          </div>
        </div>
        
        {/* Coluna 2: Navegação Rápida */}
        <div>
          <h3 className="text-white text-base md:text-lg font-light tracking-[0.12em] md:tracking-widest uppercase mb-3 md:mb-6">{t.links}</h3>
          <ul className="space-y-3 md:space-y-4 flex flex-col">
            {t.nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white transition-colors uppercase tracking-widest text-xs">{item.label}</Link>
            ))}
          </ul>
        </div>
        
        {/* Coluna 3: Informação Legal e Contactos */}
        <div>
          <h3 className="text-white text-base md:text-lg font-light tracking-[0.12em] md:tracking-widest uppercase mb-3 md:mb-6">{t.legal}</h3>
          <ul className="space-y-3 flex flex-col mb-5 md:mb-6">
            <Link href={t.termsHref} className="hover:text-white transition-colors uppercase tracking-widest text-xs">{t.terms}</Link>
            <Link href={t.privacyHref} className="hover:text-white transition-colors uppercase tracking-widest text-xs">{t.privacy}</Link>
            <a 
              href="https://www.livroreclamacoes.pt" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors uppercase tracking-widest text-xs text-stone-300 underline underline-offset-4"
            >
              {t.complaints}
            </a>
          </ul>
          
          <div className="mt-6 md:mt-8 border-t border-white/10 pt-5 md:pt-6">
            <p className="text-xs mb-4">
              <span className="block tracking-widest uppercase text-white/70 mb-1">{t.email}</span>
              <a href="mailto:montedopinheirinho@gmail.com" className="hover:text-white transition-colors">
                montedopinheirinho@gmail.com
              </a>
            </p>
            <p className="text-xs">
              <span className="block tracking-widest uppercase text-white/70 mb-2">{t.phones}</span>
              <a href="tel:+351910907432" className="hover:text-white transition-colors block mb-1">
                +351 910 907 432
              </a>
              <a href="tel:+351919435664" className="hover:text-white transition-colors block">
                +351 919 435 664
              </a>
            </p>
          </div>
        </div>
      </div>
      
      {/* Linha de Copyright e Alojamento Local */}
      <div className="max-w-7xl mx-auto px-5 md:px-6 mt-10 md:mt-16 pt-6 md:pt-8 border-t border-white/10 text-center text-[10px] sm:text-xs tracking-widest uppercase text-white/75 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Monte do Pinheirinho. {t.rights}</p>
        <p>{t.al}: 38186/AL</p>
      </div>
    </footer>
  );
}