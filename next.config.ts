import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF/WebP redimensionados por dispositivo via otimizador da Vercel;
    // as fotografias em public/ deixam de ser servidas no tamanho original.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 2678400, // 31 dias
  },
};

export default nextConfig;
