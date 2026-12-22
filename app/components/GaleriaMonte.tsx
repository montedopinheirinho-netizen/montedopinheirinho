import Image from "next/image";
import { GALERIA_MONTE } from "../../lib/galeria";
import type { FotoConfig } from "../../lib/site-config";

// Galeria fotográfica com legenda escondida em overlay: aparece ao passar o
// rato (hover) ou ao focar com o teclado (focus-within), numa faixa discreta
// com gradiente azul do Monte na base da imagem. Em mobile, sem hover, a
// legenda fica visível de forma discreta sobre a imagem.
export default function GaleriaMonte({ lang, fotos }: { lang: "pt" | "en"; fotos?: FotoConfig[] }) {
  const lista = (fotos?.length ? fotos : GALERIA_MONTE.map((f) => ({ ...f, visible: true }))).filter((f) => f.visible);
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4">
      {lista.map((foto) => {
        const cap = lang === "pt" ? foto.capPt : foto.capEn;
        return (
          <figure
            key={foto.src}
            tabIndex={0}
            className="group relative w-full h-32 sm:h-40 md:h-56 overflow-hidden border border-stone-200 bg-stone-50"
          >
            <Image
              src={foto.src}
              alt={lang === "pt" ? foto.altPt : foto.altEn}
              title={`${cap} — Monte do Pinheirinho`}
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#084063]/85 via-[#084063]/45 to-transparent px-2.5 pb-2 pt-8 text-[11px] leading-snug font-light text-white opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
              {cap} — Monte do Pinheirinho
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
