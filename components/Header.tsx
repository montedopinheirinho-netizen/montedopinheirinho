"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { equivalentPath, localeFromPath } from "../lib/i18n";

const NAV = {
  pt: [
    { href: "/o-monte", label: "O Monte" },
    { href: "/eventos", label: "Eventos" },
    { href: "/regiao", label: "Região" },
    { href: "/contactos", label: "Contactos" },
  ],
  en: [
    { href: "/en/the-house", label: "The House" },
    { href: "/en/events", label: "Events" },
    { href: "/en/region", label: "Region" },
    { href: "/en/contact", label: "Contact" },
  ],
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "/";
  const locale = localeFromPath(pathname);
  const en = locale === "en";
  const homeHref = en ? "/en" : "/";
  const bookHref = en ? "/en/book" : "/reservas";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fechar o menu mobile com Escape (acessibilidade).
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  // Seletor de língua: troca para a página equivalente na outra língua.
  const languageSelector = (
    <div
      className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider"
      aria-label={en ? "Language" : "Idioma"}
    >
      <Link
        href={equivalentPath(pathname, "pt")}
        hrefLang="pt-PT"
        aria-current={!en ? "true" : undefined}
        aria-label="Português"
        className={`px-1.5 py-2 transition-colors ${!en ? "text-white underline underline-offset-4" : "text-white/60 hover:text-white"}`}
      >
        <span aria-hidden="true">🇵🇹</span> PT
      </Link>
      <span className="text-white/30" aria-hidden="true">|</span>
      <Link
        href={equivalentPath(pathname, "en")}
        hrefLang="en"
        aria-current={en ? "true" : undefined}
        aria-label="English"
        className={`px-1.5 py-2 transition-colors ${en ? "text-white underline underline-offset-4" : "text-white/60 hover:text-white"}`}
      >
        <span aria-hidden="true">🇬🇧</span> EN
      </Link>
    </div>
  );

  return (
    <header className={`w-full fixed top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#084063] shadow-md py-2 md:py-3" : "bg-[#084063] py-2 md:py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-3">

        {/* Logótipo APENAS EM IMAGEM */}
        <Link href={homeHref} className="flex items-center" aria-label={en ? "Monte do Pinheirinho — home" : "Monte do Pinheirinho — início"}>
          <div className="w-16 h-10 md:w-20 md:h-14 relative flex-shrink-0">
            <Image src="/logo-official.png" alt={en ? "Monte do Pinheirinho logo" : "Logotipo Monte do Pinheirinho"} fill sizes="(min-width: 768px) 80px, 64px" quality={90} loading="eager" className="object-contain" />
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex gap-8 lg:gap-10 items-center text-xs font-medium text-white uppercase tracking-widest" aria-label={en ? "Main" : "Principal"}>
          {NAV[locale].map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-stone-300 transition-colors">{item.label}</Link>
          ))}
          {languageSelector}
          <Link href={bookHref} className="border border-white text-white px-8 py-3 hover:bg-white hover:text-[#084063] transition-colors">
            {en ? "Book" : "Reservar"}
          </Link>
        </nav>

        {/* Mobile: seletor de língua + botão de menu */}
        <div className="flex items-center gap-1 md:hidden">
          {languageSelector}
          <button
            type="button"
            className="text-white p-2.5 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? (en ? "Close menu" : "Fechar menu") : (en ? "Open menu" : "Abrir menu")}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile Expandido */}
      {isOpen && (
        <div id="menu-mobile" className="md:hidden bg-[#084063] border-t border-white/10 absolute w-full left-0 top-full shadow-2xl">
          <nav className="flex flex-col px-5 py-2" aria-label={en ? "Mobile" : "Menu móvel"}>
            {NAV[locale].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-white text-xs font-medium uppercase tracking-widest py-3 border-b border-white/10">{item.label}</Link>
            ))}
            <Link href={bookHref} onClick={() => setIsOpen(false)} className="bg-white text-[#084063] text-xs font-medium uppercase tracking-widest px-5 py-3.5 mt-3 mb-2 text-center hover:bg-stone-100 transition-colors">
              {en ? "Book your stay" : "Reservar Estadia"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
