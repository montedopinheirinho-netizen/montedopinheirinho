import type { Metadata } from "next";
import { routePair, type Locale } from "./i18n";

/**
 * Domínio canónico único do website.
 * O apex (sem www) redireciona para este host, por isso todos os
 * canonical, Open Graph, sitemap, robots e JSON-LD devem usar www.
 */
export const SITE_URL = "https://www.montedopinheirinho.com";
export const SITE_NAME = "Monte do Pinheirinho";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Caminho da rota, ex.: "/" ou "/reservas". */
  path: string;
  /** Fotografia real já existente em public/, ex.: "/foto-espaco.jpeg". */
  image: string;
  imageAlt: string;
  /** Língua da página; por omissão português. */
  locale?: Locale;
}

/**
 * Metadata única por página: título, descrição, canonical próprio,
 * Open Graph com fotografia e Twitter card grande.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  locale = "pt",
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const pair = routePair(path);
  const ptUrl = pair.pt === "/" ? SITE_URL : `${SITE_URL}${pair.pt}`;
  const enUrl = `${SITE_URL}${pair.en}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-PT": ptUrl,
        en: enUrl,
        "x-default": ptUrl,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_GB" : "pt_PT",
      type: "website",
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
