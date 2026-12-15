"use client";

import { useEffect } from "react";

/**
 * O layout raiz é único (lang="pt"); nas rotas /en ajustamos o atributo
 * lang do <html> para "en" no cliente. O hreflang recíproco no <head>
 * é o sinal principal para os motores de pesquisa.
 */
export default function SetHtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [lang]);
  return null;
}
