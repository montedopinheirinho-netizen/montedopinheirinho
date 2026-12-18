import { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';
import { ROUTES } from '../lib/i18n';
import { GALERIA_MONTE } from '../lib/galeria';

export default function sitemap(): MetadataRoute.Sitemap {
  // URLs PT e EN, cada um com os alternates hreflang recíprocos.
  // Sem lastModified/changeFrequency/priority: não temos datas reais
  // de alteração por página e os motores principais ignoram os restantes.
  return Object.entries(ROUTES).flatMap(([ptPath, enPath]) => {
    const ptUrl = ptPath === '/' ? SITE_URL : `${SITE_URL}${ptPath}`;
    const enUrl = `${SITE_URL}${enPath}`;
    const languages = { 'pt-PT': ptUrl, en: enUrl, 'x-default': ptUrl };
    // Fotografias da galeria (O Monte / The House) no sitemap para o Google Imagens.
    const images = ptPath === '/o-monte' ? GALERIA_MONTE.map((f) => `${SITE_URL}${f.src}`) : undefined;
    return [
      { url: ptUrl, alternates: { languages }, images },
      { url: enUrl, alternates: { languages }, images },
    ];
  });
}
