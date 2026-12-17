import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata({
  title: "Things to Do in Porto Covo & Milfontes | Monte do Pinheirinho",
  description: "Porto Covo beaches 20 min away, Milfontes, Sines, Rota Vicentina trails, reservoirs, Miróbriga and where to eat on the Alentejo coast.",
  path: "/en/region",
  locale: "en",
  image: "/foto-porto-covo.jpg",
  imageAlt: "Pessegueiro Island and Porto Covo, Costa Vicentina",
});

export default function Regiao() {
  // Coordenadas exatas do Monte do Pinheirinho para o ponto de partida do GPS
  const originCoords = "37.9011002,-8.5109246";

  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      {/* 1. HERO SECTION */}
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-4xl mx-auto">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
          Guide to the Alentejo coast and Costa Vicentina
        </span>
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 leading-tight">
          Things to do around Monte do Pinheirinho
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          From your holiday home near Santiago do Cacém: trails and reservoirs on your doorstep, the castle and the Roman ruins of Miróbriga 15 minutes away, and the beaches of Porto Covo, Vila Nova de Milfontes and Sines within 20–30 minutes. This is our Alentejo coast guide.
        </p>
      </section>

      {/* 2. NATUREZA E BARRAGENS (À PORTA DE CASA) */}
      <section id="trails" className="bg-stone-50 border-t border-stone-200 py-12 md:py-20 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center">
          <div className="order-last md:order-first">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4 block">Nature on your doorstep</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Rota Vicentina trails and reservoirs
            </h2>
            <div className="space-y-4 text-stone-600 font-light text-sm leading-relaxed mb-8">
              <p>
                <strong>Camino de Santiago and Rota Vicentina:</strong> trails pass by the house for morning walks, mountain biking and running through the Alentejo countryside, among pines and cork oaks.
              </p>
              <p>
                <strong>Fonte Serne and Campilhas reservoirs:</strong> Fonte Serne reservoir has two access points from the house — an arm 500 metres away where you can swim, and the larger part, with more water, 2 km away. Campilhas reservoir is a little further — calm waters for picnics, fishing and quiet late afternoons.
              </p>
              <p>
                <strong>On the doorstep:</strong> 500 metres from the house is an arm of Fonte Serne reservoir where you can swim, and all around are quiet dirt tracks, perfect for walks or bike rides — bicycles are available for guests.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://www.google.com/maps/dir/${originCoords}/Barragem+de+Campilhas`}
                target="_blank" 
                rel="noreferrer"
                className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
              >
                Directions: Campilhas
              </a>
              <a 
                href={`https://www.google.com/maps/dir/${originCoords}/Barragem+de+Fonte+Serne`}
                target="_blank" 
                rel="noreferrer"
                className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
              >
                Directions: Fonte Serne
              </a>
            </div>
          </div>
          <div className="h-52 sm:h-64 md:h-[450px] w-full relative order-first md:order-last border border-stone-200 shadow-sm">
            <Image src="/foto-barragem.jpg" alt="Reservoir and walking trails on the Alentejo coast near Santiago do Cacém" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 3. A CIDADE (SANTIAGO DO CACÉM) */}
      <section id="santiago" className="py-12 md:py-20 px-5 md:px-6 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center">
          <div className="h-52 sm:h-64 md:h-[450px] w-full relative border border-stone-200 shadow-sm">
            <Image src="/foto-santiago2.jpg" alt="Santiago do Cacém castle" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
          </div>
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4 block">History and convenience (15 min)</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Santiago do Cacém and the Miróbriga ruins
            </h2>
            <div className="space-y-4 text-stone-600 font-light text-sm leading-relaxed mb-8">
              <p>
                Dominated by its <strong>medieval castle and parish church</strong> on the hilltop, with views to the sea, Santiago do Cacém blends rich history with everyday convenience.
              </p>
              <p>
                Do visit the impressive <strong>Roman ruins of Miróbriga</strong>. For everyday needs there are shops and services in São Domingos and Santiago do Cacém — supermarkets, pharmacies and the essentials during your stay. Porto Covo is about 20 minutes away and Vila Nova de Milfontes about 25 minutes.
              </p>
            </div>
            <a 
              href={`https://www.google.com/maps/dir/${originCoords}/Castelo+de+Santiago+do+Cac%C3%A9m`}
              target="_blank" 
              rel="noreferrer"
              className="inline-block text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-5 py-3 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
            >
              Directions: Santiago castle
            </a>
          </div>
        </div>
      </section>

      {/* 4. ROTEIRO DO LITORAL E PRAIAS (GRID DE CARDS) */}
      <section id="beaches" className="bg-stone-100 border-t border-stone-200 py-12 md:py-24 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-16 max-w-3xl mx-auto">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
              Sea and landscapes
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Costa Vicentina beaches: Porto Covo, Milfontes and Sines
            </h2>
            <p className="text-stone-600 font-light text-sm md:text-base">
              Endless sands and the wild Atlantic a short drive from your holiday home: pick the beach of the day between Porto Covo, Vila Nova de Milfontes and Sines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            
            {/* CARD: PORTO COVO */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-porto-covo.jpg" alt="Pessegueiro Island seen from Porto Covo beaches, Costa Vicentina" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">Porto Covo</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">20 minutes away</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Stroll around Praça Marquês de Pombal and down the pedestrian street to the sea. Relax at <strong>Praia dos Buizinhos</strong> or <strong>Praia Grande</strong> and do not miss the view of <strong>Pessegueiro Island</strong>.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Porto+Covo`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Directions to Porto Covo
                </a>
              </div>
            </div>

            {/* CARD: MILFONTES */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-milfontes.jpg" alt="Vila Nova de Milfontes and the Mira river, Alentejo coast" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">V. N. de Milfontes</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">25 minutes away</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  The "Princess of the Alentejo", where the <strong>Mira River</strong> meets the ocean: river and sea beaches, water sports, dune walks and calm sands for children.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Vila+Nova+de+Milfontes`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Directions to Milfontes
                </a>
              </div>
            </div>

            {/* CARD: SINES */}
            <div className="bg-white border border-stone-200 shadow-sm flex flex-col h-full group">
              <div className="h-40 md:h-48 overflow-hidden relative">
                <Image src="/foto-sines.webp" alt="Sines bay and beach, Alentejo coast" fill sizes="(min-width: 1280px) 395px, (min-width: 768px) calc(33vw - 37px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2 text-[#084063]">Sines</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">30 minutes away</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Birthplace of Vasco da Gama, with a historic centre overlooking the bay and harbour, and surf beaches such as <strong>São Torpes</strong>. The seafront at sunset is a must.
                </p>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Sines`}
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-auto block text-center bg-[#084063] text-white py-3 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  Directions to Sines
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. GASTRONOMIA E RESTAURANTES */}
      <section id="where-to-eat" className="bg-white border-t border-stone-200 py-12 md:py-24 px-5 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-16 max-w-3xl mx-auto">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
              Flavours of the region
            </span>
            <h2 className="text-2xl md:text-4xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 text-[#084063]">
              Where to eat: Alentejo food and fresh fish
            </h2>
            <p className="text-stone-600 font-light text-sm md:text-base">
              Our recommended restaurants between Porto Covo, Vila Nova de Milfontes and Santiago do Cacém: fresh fish and seafood from the coast, migas and Alentejo pork inland.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            
            {/* Restaurante 1 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-celso.jpg" alt="A Tasca do Celso restaurant, Vila Nova de Milfontes" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">A Tasca do Celso</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">V. N. de Milfontes</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  A regional institution. A rustic, welcoming room where meat and seafood are handled masterfully. Booking a table is essential.
                </p>
                <div className="flex flex-col gap-2 mt-auto">
                  <a href="https://tascadocelso.pt/" target="_blank" rel="noreferrer" className="text-center border border-[#084063] text-[#084063] py-2 text-xs uppercase tracking-widest hover:bg-[#084063] hover:text-white transition-colors">Visit website</a>
                  <a href={`https://www.google.com/maps/dir/${originCoords}/Tasca+do+Celso,+Vila+Nova+de+Milfontes`} target="_blank" rel="noreferrer" className="text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions</a>
                </div>
              </div>
            </div>

            {/* Restaurante 2 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-mercado.jpg" alt="Mercado à Mesa restaurant, Santiago do Cacém" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Mercado à Mesa</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Santiago do Cacém</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Traditional flavours recreated with excellence. In Santiago do Cacém, one of the best town options for regional specialities.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Mercado+%C3%A0+Mesa,+Santiago+do+Cac%C3%A9m`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions</a>
              </div>
            </div>

            {/* Restaurante 3 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-miramar.jpg" alt="Miramar restaurant, Porto Covo" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Miramar</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Porto Covo</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Fresh fish grilled over charcoal with the sea breeze for company. The right choice for an authentic meal after a morning at the beach.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Restaurante+Miramar,+Porto+Covo`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions</a>
              </div>
            </div>

            {/* Restaurante 4 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-pescador.jpg" alt="O Pescador restaurant, Vila Nova de Milfontes" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">O Pescador</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">V. N. de Milfontes</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Specialising in flavours of the sea, with top-quality seafood and fish in a traditional Alentejo coast setting.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/O+Pescador,+Vila+Nova+de+Milfontes`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions</a>
              </div>
            </div>

            {/* Restaurante 5 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-bellavita.jpg" alt="La Bella Vita restaurant, Porto Covo" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">La Bella Vita</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Porto Covo</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  For days when you fancy a change from Portuguese food, refined Italian influences and wonderful views.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/La+Bella+Vita,+Porto+Covo`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions</a>
              </div>
            </div>

            {/* Restaurante 6 */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-ventura.jpg" alt="Café Ventura, São Domingos, Santiago do Cacém" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">Café Ventura</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">São Domingos (5 minutes away)</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  Our recommended local tasca, in the neighbouring village, serving petiscos and simple, home-style, genuinely delicious meals. Perfect for relaxed lunches.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/Cafe+Ventura,+S%C3%A3o+Domingos,+Santiago+do+Cac%C3%A9m`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions (great for takeaway)</a>
              </div>
            </div>

            {/* Restaurante 7 - A Paragem */}
            <div className="border border-stone-200 shadow-sm flex flex-col group">
              <div className="h-36 md:h-40 overflow-hidden relative">
                <Image src="/foto-paragem.jpg" alt="A Paragem restaurant, Foros da Casa Nova" fill sizes="(min-width: 1280px) 395px, (min-width: 1024px) calc(33vw - 37px), (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5 md:p-6 flex flex-col flex-grow bg-stone-50">
                <h3 className="text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-1 text-[#084063]">A Paragem</h3>
                <span className="text-[10px] uppercase tracking-widest text-stone-600 mb-4 block">Foros da Casa Nova</span>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-5 md:mb-6 flex-grow">
                  A brilliant <strong>takeaway</strong> choice to eat back at the house: delicious migas, pork lagartos, Alentejo pork and impeccable pork cheeks.
                </p>
                <a href={`https://www.google.com/maps/dir/${originCoords}/A+Paragem,+Foros+da+Casa+Nova`} target="_blank" rel="noreferrer" className="mt-auto text-center bg-[#084063] text-white py-2 text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">Directions (great for takeaway)</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PARCEIROS LOCAIS */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4">Our local partner</h2>
            <p className="text-stone-600 font-light max-w-2xl mx-auto text-sm md:text-base">
              Beyond restaurants, we value sustainable local produce and local shops.
            </p>
          </div>
          
          <div className="border border-stone-200 bg-white p-5 sm:p-8 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-12 shadow-sm">
            <div className="w-full md:w-1/3 h-36 md:h-48 bg-stone-50 flex items-center justify-center p-6 border border-stone-200">
              <div className="relative w-full h-full"><Image src="/logo-pecados.png" alt="Pecados do Alentejo logo" fill sizes="(min-width: 1280px) 360px, (min-width: 768px) calc(33vw - 80px), calc(100vw - 144px)" quality={90} className="object-contain" /></div>
            </div>
            <div className="w-full md:w-2/3 flex flex-col">
              <h3 className="text-xl font-medium uppercase tracking-[0.12em] md:tracking-widest mb-4 text-[#084063]">Pecados do Alentejo</h3>
              <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
                A gourmet Alentejo brand celebrating the region’s recipes, wines, cheeses and sweets. During your stay you can order and collect from their shop in São Domingos village, 5 minutes from your door.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://pecadosdoalentejo.pt" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-8 py-4 text-[#084063] hover:bg-[#084063] hover:text-white transition-colors"
                >
                  Visit the partner shop
                </a>
                <a 
                  href={`https://www.google.com/maps/dir/${originCoords}/Pecados+do+Alentejo,+S%C3%A3o+Domingos`}
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[10px] sm:text-xs uppercase tracking-widest font-medium border border-[#084063] px-8 py-4 bg-[#084063] text-white hover:opacity-90 transition-opacity"
                >
                  Directions: shop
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
            Your base between countryside and beaches
          </h2>
          <p className="text-white/85 font-light text-[15px] md:text-base leading-relaxed mb-7 md:mb-8">
            An exclusive holiday home with a private pool sleeping up to 12, 20 minutes from Porto Covo. Check availability for your Alentejo dates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/en/book" className="px-8 py-3.5 md:px-10 md:py-4 bg-white text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors">
              See availability and rates
            </Link>
            <Link href="/en/the-house" className="px-8 py-3.5 md:px-10 md:py-4 border border-white text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/10 transition-colors">
              Explore the house
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}