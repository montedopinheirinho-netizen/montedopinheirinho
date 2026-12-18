import { FOTOS_MONTE } from "../../../lib/fotos";

// Serve as fotografias de 2026-12-18 com URLs descritivas (/imagens/<nome>.jpg)
// para indexação no Google Imagens. Os dados vivem em lib/fotos-data/*.ts
// (base64) porque o conector GitHub só empurra ficheiros de texto; quando
// houver upload binário, mover para public/ mantendo os mesmos nomes.
export const dynamic = "force-static";

export function generateStaticParams() {
  return FOTOS_MONTE.map((f) => ({ ficheiro: f.file }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ ficheiro: string }> },
) {
  const { ficheiro } = await params;
  const foto = FOTOS_MONTE.find((f) => f.file === ficheiro);
  if (!foto) return new Response("Not found", { status: 404 });
  const mod = await import(`../../../lib/fotos-data/${ficheiro.replace(/\.jpg$/, "")}.ts`);
  const bytes = Buffer.from(mod.data as string, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
