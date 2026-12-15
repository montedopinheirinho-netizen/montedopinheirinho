import type { Metadata } from "next";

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
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "pt_PT",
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
