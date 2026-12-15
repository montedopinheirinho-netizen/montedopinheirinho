import { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/o-monte',
    '/eventos',
    '/regiao',
    '/reservas',
    '/contactos',
    '/termos',
    '/privacidade',
  ];

  // Sem lastModified/changeFrequency/priority: não temos datas reais
  // de alteração por página e os motores principais ignoram os restantes.
  return paths.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
  }));
}
