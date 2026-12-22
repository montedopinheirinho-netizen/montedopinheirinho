import { DEFAULT_CONFIG, mergeConfig, type SiteConfig } from "./site-config";

// Lê a configuração publicada (site_config) no servidor. Qualquer falha
// (BD em baixo, tabela vazia, timeout) devolve os valores por omissão
// em código — o site nunca parte nem mostra preços errados/vazios.
export async function getSiteConfig(): Promise<SiteConfig> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return structuredClone(DEFAULT_CONFIG);
  try {
    const res = await fetch(
      `${url}/rest/v1/site_config?id=eq.main&select=config`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(4000),
      }
    );
    if (!res.ok) return structuredClone(DEFAULT_CONFIG);
    const rows = (await res.json()) as Array<{ config?: unknown }>;
    return mergeConfig(rows?.[0]?.config);
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}
