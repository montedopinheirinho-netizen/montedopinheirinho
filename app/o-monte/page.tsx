import Link from "next/link";
import Image from "next/image";

import { FOTOS_MONTE } from "../../lib/fotos";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Casa para Grupos no Alentejo | Monte do Pinheirinho",
  description: "200 m², 5 quartos, sala com lareira, cozinha equipada, piscina privada e 6 ha em Santiago do Cacém, para grupos até 12, a 20 min de Porto Covo.",
  path: "/o-monte",
  image: "/sala-comum.jpg",
  imageAlt: "Sala comum e cozinha do Monte do Pinheirinho",
});

export default function OMonte() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      {/* 1. HERO / INTRODUÇÃO */}
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-3xl mx-auto">
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">
          A sua casa de campo no Alentejo
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base">
          Turismo rural em Santiago do Cacém: casa inteira exclusiva com 6 hectares de privacidade absoluta, a 1h30 de Lisboa e a 20 minutos das praias de Porto Covo, na Costa Vicentina. Um refúgio para famílias e grupos até 12 hóspedes, com a traça típica alentejana e todo o conforto.
        </p>
      </section>

      {/* 2. ESPECIFICAÇÕES TÉCNICAS RÁPIDAS */}
      <section className="bg-stone-50 py-8 md:py-12 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 text-center">
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">5</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Quartos Espaçosos</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">200 m²</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Área Interior</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">6 Ha</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Terreno Privado</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">9.3 / 10</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Avaliação no Booking.com</p>
          </div>
        </div>
      </section>

      {/* 3. QUARTOS E ZONAS COMUNS (LAYOUT ALTERNADO) */}
      <section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="h-56 sm:h-72 md:h-[600px] w-full relative">
            <Image src="/quarto-principal.JPG" alt="Quarto principal da casa de campo do Monte do Pinheirinho" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4">Descanso Absoluto</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">5 quartos para até 12 hóspedes</h2>
            <ul className="space-y-4 text-stone-600 font-light text-sm md:text-base">
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Cinco quartos confortáveis, decorados com detalhe e harmonia, para o descanso de famílias e grupos de amigos.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Divisões versáteis equipadas com camas de casal e camas individuais de apoio.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Duas casas de banho completas (com bidé e chuveiro), aquecimentos em todos os quartos e berço para bebé disponível.</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-stone-50">
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center order-last md:order-first">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4">Convívio</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Sala com lareira e cozinha equipada</h2>
            <ul className="space-y-4 text-stone-600 font-light text-sm md:text-base">
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Ampla sala de estar com televisão de ecrã plano, ar condicionado e lareira para as noites mais frescas, o verdadeiro coração da casa.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Comunicação direta com o alpendre exterior, unindo o conforto interior à natureza.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Cozinha totalmente equipada com frigorífico, máquina de café e todos os utensílios essenciais.</li>
            </ul>
          </div>
          <div className="h-56 sm:h-72 md:h-[600px] w-full relative order-first md:order-last">
            <Image src="/sala-comum.jpg" alt="Sala comum com lareira e cozinha equipada do Monte do Pinheirinho" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 4. COMODIDADES DE EXCELÊNCIA */}
      <section className="py-12 md:py-24 px-6 bg-[#084063] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-16">
            Piscina privada e comodidades da casa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Piscina e ar livre</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">Piscina exterior privada, relvado espaçoso para jogos, alpendre, comodidades para churrascos, bicicletas para os hóspedes e zonas de descanso à sombra dos pinheiros. A casa toda e os 6 hectares são sempre só para o vosso grupo — nunca alugamos quartos.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Wi-Fi em toda a casa</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">Acesso Wi-Fi em toda a propriedade e cozinha totalmente equipada para os hóspedes. Sem serviço incluído, mas deixamos sempre um cabaz de boas-vindas à chegada, e há serviço opcional de empregada, cozinheira e limpeza contratável durante a estadia.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Perto das praias e das barragens</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">Um braço da Barragem de Fonte Serne a 500 metros para tomar banho e a parte principal a 2 km, com mota de água, barco, ski aquático e canoagem; Santiago do Cacém a 15 minutos, praias de Porto Covo a cerca de 20 minutos e Vila Nova de Milfontes a cerca de 25 minutos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALERIA DE IMAGENS (COM AS EXTENSÕES EXATAS .JPG) */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-6 md:mb-12">
            <div>
              <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-2">Galeria Fotográfica</h2>
              <p className="text-stone-600 font-light text-sm">Quartos, sala, piscina, alpendre e os 6 hectares do Monte do Pinheirinho.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link href="/reservas" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
                Verificar Disponibilidade →
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4">
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-1.JPG" alt="Corredor da casa de campo do Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-2.JPG" alt="Quarto de casal do Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-3.JPG" alt="Quarto do Monte do Pinheirinho, Santiago do Cacém" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-4.JPG" alt="Quarto com janela para o campo alentejano" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-5.jpeg" alt="Exterior da casa do Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-6.jpeg" alt="Alpendre e rede de descanso no Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-7.jpg" alt="Jardim e pinheiros do Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-8.jpg" alt="Piscina privada e espreguiçadeiras do Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-9.jpg" alt="Pérgola e relvado para celebrações no Alentejo" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-10.jpg" alt="Alpendre da casa de campo no Alentejo" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>

            {FOTOS_MONTE.map((foto) => (
              <figure key={foto.file} className="border border-stone-200 bg-white">
                <div className="relative w-full h-32 sm:h-40 md:h-56">
                  <Image src={foto.src} alt={foto.altPt} title={foto.capPt} fill loading="lazy" sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" />
                </div>
                <figcaption className="px-2 py-1.5 text-[11px] leading-snug text-stone-600 font-light">{foto.capPt} — Monte do Pinheirinho</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA + LIGAÇÕES INTERNAS */}
      <section className="py-12 md:py-16 px-5 md:px-6 bg-stone-50 border-t border-stone-200 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4 md:mb-6 leading-snug">
            Férias no campo, praias a 20 minutos
          </h2>
          <p className="text-stone-600 font-light text-[15px] md:text-base leading-relaxed mb-7 md:mb-8">
            Veja o que fazer à volta do Monte — praias de Porto Covo e Vila Nova de Milfontes, trilhos da Rota Vicentina, barragens e restaurantes — e confirme a disponibilidade para as suas datas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/reservas" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              Ver disponibilidade e preços
            </Link>
            <Link href="/regiao" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              O que fazer na região
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}