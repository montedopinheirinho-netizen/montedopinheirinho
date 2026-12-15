import Image from "next/image";

/**
 * Selo discreto do parceiro de eventos Épico Eventos.
 * Versão pequena e elegante do cartão fornecido pelo parceiro
 * (o original tinha 480px de largura). O logótipo oficial é
 * dourado sobre branco opaco, por isso assenta num cartão branco
 * arredondado, legível sobre o footer azul e sobre fundos claros.
 * A imagem remota passa pelo otimizador (remotePatterns em
 * next.config.ts) e é servida a ~132px, com poucos KB.
 */
export default function EpicoSeal({
  locale = "pt",
  caption,
}: {
  locale?: "pt" | "en";
  caption?: string;
}) {
  const en = locale === "en";
  const label = caption ?? (en ? "Events partner" : "Parceiro de eventos");
  return (
    <a
      href="https://www.epicoeventos.pt/fornecedores/monte-do-pinheirinho"
      target="_blank"
      rel="noopener noreferrer"
      title={
        en
          ? "Monte do Pinheirinho on Épico Eventos"
          : "Monte do Pinheirinho na Épico Eventos"
      }
      className="inline-flex flex-col items-center gap-1.5 rounded-md bg-white px-4 py-2.5 shadow-sm ring-1 ring-black/5 transition-opacity hover:opacity-90"
    >
      <Image
        src="https://www.epicoeventos.pt/logo.png"
        alt="Épico Eventos"
        width={132}
        height={56}
        sizes="132px"
        className="h-auto w-[132px] object-contain"
      />
      <span className="text-[9px] uppercase tracking-[0.22em] text-stone-500">
        {label}
      </span>
    </a>
  );
}
