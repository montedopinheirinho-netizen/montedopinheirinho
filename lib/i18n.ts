/**
 * Rotas PT/EN do Monte do Pinheirinho.
 * PT vive na raiz (/, /o-monte, ...) e EN em /en/... com slugs em inglês.
 * O seletor de língua no header usa este mapa para trocar para a página
 * equivalente na outra língua, e o SEO (hreflang/sitemap) usa o mesmo mapa.
 */
export type Locale = "pt" | "en";

export const ROUTES: Record<string, string> = {
  "/": "/en",
  "/o-monte": "/en/the-house",
  "/eventos": "/en/events",
  "/regiao": "/en/region",
  "/reservas": "/en/book",
  "/contactos": "/en/contact",
  "/termos": "/en/terms",
  "/privacidade": "/en/privacy",
};

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

/** Página equivalente na língua pedida (homepage da língua se não houver mapa). */
export function equivalentPath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (target === "en") {
    return ROUTES[clean] ?? "/en";
  }
  const entry = Object.entries(ROUTES).find(([, en]) => en === clean);
  return entry ? entry[0] : "/";
}

/** Par PT/EN de uma rota, para canonical/hreflang. */
export function routePair(path: string): { pt: string; en: string } {
  const clean = path.replace(/\/$/, "") || "/";
  if (ROUTES[clean]) return { pt: clean, en: ROUTES[clean] };
  const entry = Object.entries(ROUTES).find(([, en]) => en === clean);
  if (entry) return { pt: entry[0], en: clean };
  return { pt: clean, en: clean };
}
