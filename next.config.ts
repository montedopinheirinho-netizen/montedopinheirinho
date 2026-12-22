import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF/WebP redimensionados por dispositivo via otimizador da Vercel;
    // as fotografias em public/ deixam de ser servidas no tamanho original.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 2678400, // 31 dias
    // Logótipo oficial do parceiro Épico Eventos (selo no footer/Eventos),
    // servido pequeno pelo otimizador em vez do PNG original.
    remotePatterns: [
      { protocol: "https", hostname: "www.epicoeventos.pt", pathname: "/logo.png" },
      // Fotografias carregadas no /admin (Supabase Storage).
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default nextConfig;
