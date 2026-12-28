import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Casamentos até 250 no Alentejo | Monte do Pinheirinho",
  description: "Casamentos e eventos até 250 pessoas em 6 ha exclusivos em Santiago do Cacém: relvado, alpendre, piscina e alojamento até 12. Preço sob orçamento.",
  path: "/eventos",
  image: "/foto-piscina.jpeg",
  imageAlt: "Piscina e relvado do Monte do Pinheirinho para celebrações",
});

export default function Eventos() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-4xl mx-auto">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
          Casamentos e celebrações no campo
        </span>
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 leading-tight">
          Casamentos e eventos até 250 pessoas no Alentejo
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Seis hectares de privacidade absoluta em Santiago do Cacém, com relvado, alpendre e piscina privada: o cenário para casamentos, aniversários e eventos de empresa até 250 pessoas, longe da agitação urbana, a 20 minutos das praias de Porto Covo e a 1h30 de Lisboa. O preço é sempre sob orçamento — só o espaço ou pacote completo, conforme o que procuram.
        </p>
      </section>

      <section className="bg-stone-50 border-t border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="h-72 md:h-64 sm:h-80 md:h-[500px] w-full relative">
            {/* Atualizado para eventos-casamento.png */}
            <Image src="/eventos-casamento.png" alt="Mesa de casamento ao ar livre no Monte do Pinheirinho, Alentejo" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Casamentos e celebrações privadas</h2>
            <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
              Desde batizados e baby showers intimistas a casamentos no campo e jantares privados sob as estrelas. O amplo relvado recebe tendas elegantes e cocktails ao final da tarde junto à piscina, e a casa aloja até 12 hóspedes em 5 quartos.
            </p>
            <Link href="/contactos" className="text-xs uppercase tracking-widest font-medium border-b border-[#084063] pb-1 self-start hover:text-blue-700 transition-colors">
              Pedir Orçamento
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-white">
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center order-last md:order-first">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Eventos de empresa e team building</h2>
            <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
              Para empresas que procuram reforçar laços ou realizar ativações de marca, os seis hectares permitem atividades de team building, reuniões ao ar livre e alojamento conjunto para a equipa em 5 quartos.
            </p>
            <Link href="/contactos" className="text-xs uppercase tracking-widest font-medium border-b border-[#084063] pb-1 self-start hover:text-blue-700 transition-colors">
              Planear Evento de Empresa
            </Link>
          </div>
          <div className="h-72 md:h-64 sm:h-80 md:h-[500px] w-full relative order-first md:order-last">
            {/* Atualizado para eventos-corporate.png */}
            <Image src="/eventos-corporate.png" alt="Mesa posta para evento de empresa no Monte do Pinheirinho" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* PARCEIRO OFICIAL — ÉPICO EVENTOS */}
      <section className="py-12 md:py-16 px-5 md:px-6 bg-white border-t border-stone-200">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
          <div className="shrink-0 rounded-md bg-white px-5 py-4 shadow-sm ring-1 ring-black/5">
            <Image
              src="https://www.epicoeventos.pt/logo.png"
              alt="Épico Eventos"
              width={132}
              height={56}
              sizes="132px"
              className="h-auto w-[132px] object-contain"
            />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4">
              Parceiro oficial
            </h2>
            <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-5">
              A Épico Eventos é a parceira oficial de produção de eventos e casamentos no Monte do Pinheirinho. Quem celebra connosco pode contar com o acompanhamento da Épico na conceção e produção do dia, num espaço de 6 hectares em exclusivo para até 250 pessoas. O preço de cada evento é sempre definido sob orçamento.
            </p>
            <a
              href="https://www.epicoeventos.pt/fornecedores/monte-do-pinheirinho"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#084063] underline underline-offset-4 decoration-[#084063]/40 hover:decoration-[#084063] transition-colors"
            >
              Épico Eventos — produção de casamentos e eventos no Monte do Pinheirinho
            </a>
          </div>
        </div>
      </section>

      {/* PORQUÊ O MONTE + CTA */}
      <section className="py-12 md:py-20 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 md:mb-10 leading-snug">
            Porquê celebrar no Monte do Pinheirinho
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-left mb-8 md:mb-12">
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Exclusividade total:</strong> a casa toda e os 6 hectares só para o seu evento, até 250 pessoas, sem outros hóspedes nem vizinhos por perto. Preço sob orçamento.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Alojamento no local:</strong> casa com 5 quartos para até 12 hóspedes, ideal para noivos, família ou equipa.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Entre o campo e o mar:</strong> praias de Porto Covo a 20 minutos e Vila Nova de Milfontes a 25 minutos para o fim de semana.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Perto de Lisboa:</strong> cerca de 1h30 de carro até Santiago do Cacém, no Alentejo Litoral.</li>
          </ul>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/contactos" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              Pedir orçamento para o evento
            </Link>
            <Link href="/o-monte" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              Conhecer a casa
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}