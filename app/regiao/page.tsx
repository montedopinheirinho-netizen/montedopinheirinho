import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "O Que Fazer em Porto Covo e Milfontes | Monte do Pinheirinho",
  description: "Praias de Porto Covo a 20 min, Milfontes, Sines, trilhos da Rota Vicentina, barragens, Miróbriga e onde comer no Alentejo Litoral, a partir do Monte.",
  path: "/regiao",
  image: "/foto-porto-covo.jpg",
  imageAlt: "Ilha do Pessegueiro e Porto Covo, Costa Vicentina",
});

export default function Regiao() {
  // Coordenadas exatas do Monte do Pinheirinho para o ponto de partida do GPS
  const originCoords = "37.9011002,-8.5109246";

  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      {/* 1. HERO SECTION */}
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-4xl mx-auto">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
          Guia do Alentejo Litoral e da Costa Vicentina
        </span>
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 leading-tight">
          O que fazer à volta do Monte do Pinheirinho
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          A partir da sua casa de campo em Santiago do Cacém: trilhos e barragens à porta de casa, o castelo e as Ruínas Romanas de Miróbriga a 15 minutos, e as praias de Porto Covo, Vila Nova de Milfontes e Sines a 20–30 minutos. Este é o nosso roteiro do Alentejo Litoral.
        </p>
      </section>

      {/* 2. NATUREZA E BARRAGENS (À PORTA DE CASA) */}
      <section id="trilhos" className="bg-stone-50 border-t border-stone-200 py-12 md:py-20 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center">
          <div className="order-last md:order-first">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4 block">A Natureza ao Seu Redor</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Trilhos da Rota Vicentina e barragens
            </h2>
            <div className="space-y-4 text-stone-600 font-light text-sm leading-relaxed mb-8">
              <p>
                <strong>Caminhos de Santiago e Rota Vicentina:</strong> junto ao Monte passam trilhos para caminhadas matinais, passeios de bicicleta (BTT) e jogging imerso no campo alentejano, entre pinheiros e montado.
              </p>
              <p>
                <strong>Barragens de Fonte Serne e Campilhas:</strong> a Barragem de Fonte Serne tem dois acessos a partir do Monte — um braço a 500 metros, onde se pode tomar banho, e a parte maior, com mais água, a 2 km. A Barragem de Campilhas fica um pouco mais à frente — espelhos de água para piqueniques, pesca desportiva e fins de tarde tranquilos.
              </p>
              <p>
                <strong>À porta de casa:</strong> a 500 metros do Monte fica um braço da Barragem de Fonte Serne onde se pode ir tomar banho, e à volta muitos caminhos de terra sossegados, ótimos para passear a pé ou de bicicleta — temos bicicletas disponíveis para os hóspedes.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://www.google.com/maps/dir/${originCoords}/Barragem+de+Campilhas`}
                target="_blank" 
                rel="noreferrer"
                className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
              >
                Direções: Campilhas
              </a>
              <a 
                href={`https://www.google.com/maps/dir/${originCoords}/Barragem+de+Fonte+Serne`}
                target="_blank" 
                rel="noreferrer"
                className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
              >
                Direções: Fonte Serne
              </a>
            </div>
          </div>
          <div className="h-52 sm:h-64 md:h-[450px] w-full relative order-first md:order-last border border-stone-200 shadow-sm">
            <Image src="/foto-barragem.jpg" alt="Barragem e trilhos no Alentejo Litoral, perto de Santiago do Cacém" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 3. A CIDADE (SANTIAGO DO CACÉM) */}
      <section id="santiago" className="py-12 md:py-20 px-5 md:px-6 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center">
          <div className="h-52 sm:h-64 md:h-[450px] w-full relative border border-stone-200 shadow-sm">
            <Image src="/foto-santiago2.jpg" alt="Castelo de Santiago do Cacém" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
          </div>
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4 block">História e Conveniência (15 min)</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Santiago do Cacém e as Ruínas de Miróbriga
            </h2>
            <div className="space-y-4 text-stone-600 font-light text-sm leading-relaxed mb-8">
              <p>
                Dominada pelo seu imponente <strong>Castelo Medieval e Igreja Matriz</strong>, que se erguem no topo da colina com vista até ao mar, Santiago do Cacém é a fusão perfeita entre a riqueza histórica e a conveniência urbana.
              </p>
              <p>
                Sugerimos uma visita às impressionantes <strong>Ruínas Romanas de Miróbriga</strong>. Para o dia a dia, há comércio e serviços em São Domingos e em Santiago do Cacém — supermercados, farmácias e o essencial durante a estadia. Porto Covo fica a cerca de 20 minutos e Vila Nova de Milfontes a cerca de 25 minutos.
              </p>
            </div>
            <a 
              href={`https://www.google.com/maps/dir/${originCoords}/Castelo+de+Santiago+do+Cac%C3%A9m`}
              target="_blank" 
              rel="noreferrer"
              className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
            >
              Direções: Castelo de Santiago
            </a>
          </div>
        </div>
      </section>

      {/* 4. ROTEIRO DO LITORAL E PRAIAS (GRID DE CARDS) */}
      <section id="praias" className="bg-stone-100 border-t border-stone-200 py-12 md:py-24 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-16 max-w-3xl mx-auto">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
              Mar e Paisagens
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Praias da Costa Vicentina: Porto Covo, Milfontes e Sines
            </h2>
            <p className="text-stone-600 font-light text-sm md:text-base">
              Areais a perder de vista e o Atlântico selvagem a uma curta viagem de carro da sua casa de férias: escolha a praia do dia entre Porto Covo, Vila Nova de Milfontes e Sines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            
            {/* CARD: PORTO COVO */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-porto-covo.jpg" alt="Ilha do Pessegueiro vista das praias de Porto Covo, Costa Vicentina" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">Porto Covo</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">A 20 Minutos</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Passeie pela Praça Marquês de Pombal e pela rua pedonal até ao mar. Relaxe na <strong>Praia dos Buizinhos</strong> ou na <strong>Praia Grande</strong> e não perca a vista para a <strong>Ilha do Pessegueiro</strong>.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Porto+Covo`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Navegar para Porto Covo
                </a>
              </div>
            </div>

            {/* CARD: MILFONTES */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-milfontes.jpg" alt="Vila Nova de Milfontes e o rio Mira, Alentejo Litoral" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">V. N. de Milfontes</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">A 25 Minutos</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  A "Princesa do Alentejo", onde o <strong>Rio Mira</strong> encontra o oceano: praias de rio e de mar, desportos náuticos, caminhadas nas dunas e areais calmos para ir com crianças.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Vila+Nova+de+Milfontes`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Navegar para Milfontes
                </a>
              </div>
            </div>

            {/* CARD: SINES */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-sines.webp" alt="Baía e praia de Sines, Alentejo Litoral" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">Sines</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">A 30 Minutos</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  O berço de Vasco da Gama. Esconde um centro histórico debruçado sobre a baía e o porto de abrigo, e praias famosas pelo surf como a de <strong>São Torpes</strong>. A marginal ao pôr do sol é obrigatória.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Sines`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Navegar para Sines
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. GASTRONOMIA E RESTAURANTES */}
      <section id="onde-comer" className="bg-white border-t border-stone-200 py-12 md:py-24 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-16 max-w-3xl mx-auto">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
              Sabores da Região
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Onde comer: gastronomia alentejana e peixe fresco
            </h2>
            <p className="text-stone-600 font-light text-sm md:text-base">
              Os nossos restaurantes recomendados entre Porto Covo, Vila Nova de Milfontes e Santiago do Cacém: peixe e marisco frescos da costa, migas e carne de porco alentejana do interior.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            
            {/* Restaurante 1 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-celso.jpg" alt="Restaurante A Tasca do Celso, Vila Nova de Milfontes" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">A Tasca do Celso</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">V. N. de Milfontes</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Uma instituição na região. Ambiente rústico e acolhedor, onde as carnes e o marisco são tratados com mestria. É fundamental reservar mesa.
                </p>
                <div className="flex flex-col gap-2 mt-auto">
                  <a href="https://tascadocelso.pt/" target="_blank" rel="noreferrer" className="text-center border border-[#084063] text-[#084063] py-2 text-xs uppercase tracking-widest hover:bg-[#084063] hover:text-white transition-colors">Visitar Site</a>
                  <a href={`https://www.google.com/maps/dir/${originCoords}/Tasca+do+Celso,+Vila+Nova+de+Milfontes`} target="_blank" rel="noreferrer" className="text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções</a>
                </div>
              </div>
            </div>

            {/* Restaurante 2 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-mercado.jpg" alt="Restaurante Mercado à Mesa, Santiago do Cacém" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Mercado à Mesa</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Santiago do Cacém</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Sabores tradicionais recriados com excelência. Localizado em Santiago do Cacém, é uma das melhores opções de cidade para provar iguarias regionais.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Mercado+%C3%A0+Mesa,+Santiago+do+Cac%C3%A9m`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções</a>
              </div>
            </div>

            {/* Restaurante 3 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-miramar.jpg" alt="Restaurante Miramar, Porto Covo" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Miramar</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Porto Covo</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Peixe fresco grelhado no carvão com a maresia como companhia. A escolha certa para uma refeição autêntica após uma manhã de praia.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Restaurante+Miramar,+Porto+Covo`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções</a>
              </div>
            </div>

            {/* Restaurante 4 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-pescador.jpg" alt="Restaurante O Pescador, Vila Nova de Milfontes" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">O Pescador</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">V. N. de Milfontes</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Especializado nos sabores do mar, oferece mariscos e peixes de extrema qualidade num ambiente tradicional na costa alentejana.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/O+Pescador,+Vila+Nova+de+Milfontes`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções</a>
              </div>
            </div>

            {/* Restaurante 5 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-bellavita.jpg" alt="Restaurante La Bella Vita, Porto Covo" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">La Bella Vita</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Porto Covo</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Para os dias em que apetece variar da gastronomia portuguesa, este restaurante apresenta uma influência italiana requintada e vistas maravilhosas.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/La+Bella+Vita,+Porto+Covo`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções</a>
              </div>
            </div>

            {/* Restaurante 6 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-ventura.jpg" alt="Café Ventura, São Domingos, Santiago do Cacém" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Café Ventura</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">São Domingos (A 5 minutos)</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  A nossa tasca típica recomendada. Fica na aldeia vizinha e serve petiscos e refeições simples, caseiras e genuinamente deliciosas. Perfeito para almoços descontraídos.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Cafe+Ventura,+S%C3%A3o+Domingos,+Santiago+do+Cac%C3%A9m`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções (Ideal para Take-Away)</a>
              </div>
            </div>

            {/* Restaurante 7 - A Paragem */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-paragem.jpg" alt="Restaurante A Paragem, Foros da Casa Nova" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">A Paragem</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Foros da Casa Nova</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  A escolha brilhante para <strong>Take-Away</strong> para comer no Monte. Preparam migas deliciosas, lagartos, carne de porco alentejana e bochechas irrepreensíveis.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/A+Paragem,+Foros+da+Casa+Nova`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Direções (Ideal para Take-Away)</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PARCEIROS LOCAIS */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4">A Nossa Parceria de Excelência</h2>
            <p className="text-stone-600 font-light max-w-2xl mx-auto text-sm md:text-base">
              Para além dos restaurantes, valorizamos a produção sustentável e os comerciantes locais.
            </p>
          </div>
          
          <div className="border border-stone-200 bg-white p-5 sm:p-8 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-12 shadow-sm">
            <div className="w-full md:w-1/3 h-36 md:h-48 bg-stone-50 flex items-center justify-center p-6 border border-stone-200">
              <div className="relative w-full h-full"><Image src="/logo-pecados.png" alt="Logótipo Pecados do Alentejo" fill sizes="(min-width: 1280px) 360px, (min-width: 768px) calc(33vw - 80px), calc(100vw - 144px)" quality={90} className="object-contain" /></div>
            </div>
            <div className="w-full md:w-2/3 flex flex-col">
              <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-4 text-[#084063]">Pecados do Alentejo</h3>
              <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
                Uma marca dedicada aos produtos gourmet, celebrando as receitas, os vinhos, os queijos e os doces únicos do Alentejo. Durante a sua estadia, tem a comodidade de encomendar estes produtos e levantá-los na loja na aldeia de São Domingos, a 5 minutos da sua porta.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://pecadosdoalentejo.pt" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-8 py-4 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
                >
                  Visitar Loja do Parceiro
                </a>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Pecados+do+Alentejo,+S%C3%A3o+Domingos`}
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-8 py-4 bg-[#084063] text-white hover:opacity-90 transition-opacity"
                >
                  Direções: Loja
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-12 md:py-16 px-5 md:px-6 bg-[#084063] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4 md:mb-6 leading-snug">
            A sua base entre o campo e as praias
          </h2>
          <p className="text-white/85 font-light text-[15px] md:text-base leading-relaxed mb-7 md:mb-8">
            Casa de campo com piscina privada para grupos até 12 hóspedes, a 20 minutos de Porto Covo. Confirme a disponibilidade para as suas datas no Alentejo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/reservas" className="px-8 py-3.5 md:px-10 md:py-4 bg-white text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors">
              Ver disponibilidade e preços
            </Link>
            <Link href="/o-monte" className="px-8 py-3.5 md:px-10 md:py-4 border border-white text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/10 transition-colors">
              Conhecer a casa
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}