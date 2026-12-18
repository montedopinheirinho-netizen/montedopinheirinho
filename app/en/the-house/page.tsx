import Link from "next/link";
import Image from "next/image";

import { FOTOS_MONTE } from "../../../lib/fotos";
import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata({
  title: "Group Holiday Home in the Alentejo | Monte do Pinheirinho",
  description: "200 m², 5 bedrooms, fireplace living room, equipped kitchen, private pool and 6 hectares near Santiago do Cacém, for groups up to 12.",
  path: "/en/the-house",
  locale: "en",
  image: "/sala-comum.jpg",
  imageAlt: "Living room and kitchen at Monte do Pinheirinho",
});

export default function OMonte() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      {/* 1. HERO / INTRODUÇÃO */}
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-3xl mx-auto">
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">
          Your country house in the Alentejo
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base">
          An exclusive whole-house holiday home with 6 hectares of complete privacy near Santiago do Cacém, 1h30 from Lisbon and 20 minutes from the beaches of Porto Covo, on the Costa Vicentina. A retreat for families and groups of up to 12 guests, with traditional Alentejo character and every comfort.
        </p>
      </section>

      {/* 2. ESPECIFICAÇÕES TÉCNICAS RÁPIDAS */}
      <section className="bg-stone-50 py-8 md:py-12 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 text-center">
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">5</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Spacious bedrooms</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">200 m²</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Indoor area</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">6 Ha</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Private grounds</p>
          </div>
          <div className="p-4 md:p-6 bg-white border border-stone-100 shadow-sm">
            <p className="text-2xl font-light mb-1">9.3 / 10</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Rated on Booking.com</p>
          </div>
        </div>
      </section>

      {/* 3. QUARTOS E ZONAS COMUNS (LAYOUT ALTERNADO) */}
      <section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="h-56 sm:h-72 md:h-[600px] w-full relative">
            <Image src="/quarto-principal.JPG" alt="Main bedroom of the Monte do Pinheirinho holiday home" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4">Deep rest</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">5 bedrooms sleeping up to 12 guests</h2>
            <ul className="space-y-4 text-stone-600 font-light text-sm md:text-base">
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Five comfortable bedrooms, decorated with care, for families and groups of friends to rest well.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Flexible rooms with double beds and single beds.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Two full bathrooms (with bidet and shower), heating in every bedroom and a baby cot available.</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-stone-50">
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center order-last md:order-first">
            <span className="text-[10px] md:text-xs uppercase tracking-widest text-stone-600 font-medium mb-4">Getting together</span>
            <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Living room with fireplace and equipped kitchen</h2>
            <ul className="space-y-4 text-stone-600 font-light text-sm md:text-base">
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>A generous living room with a flat-screen TV, air conditioning and a fireplace for cooler evenings — the heart of the house.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>Direct access to the outdoor porch, bringing indoor comfort and nature together.</li>
              <li className="flex items-start"><span className="text-[#084063] mr-3">•</span>A fully equipped kitchen with fridge, coffee machine and all the essential utensils.</li>
            </ul>
          </div>
          <div className="h-56 sm:h-72 md:h-[600px] w-full relative order-first md:order-last">
            <Image src="/sala-comum.jpg" alt="Living room with fireplace and equipped kitchen at Monte do Pinheirinho" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 4. COMODIDADES DE EXCELÊNCIA */}
      <section className="py-12 md:py-24 px-6 bg-[#084063] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-16">
            Private pool and house amenities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Pool and outdoors</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">Private outdoor pool, a wide lawn for games, a shaded porch, barbecue facilities, bicycles for guests and quiet corners under the pines. The whole house and 6 hectares are always just for your group — we never rent rooms.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Wi-Fi throughout the house</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">Wi-Fi across the property and a fully equipped kitchen for guests to cook. No service is included, but we always leave a welcome basket on arrival, and optional housekeeping, a cook and cleaning can be hired during your stay.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-[1px] bg-white/30 mb-6"></div>
              <h3 className="text-lg uppercase tracking-[0.12em] md:tracking-widest mb-3 font-medium">Near beaches and reservoirs</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">An arm of Fonte Serne reservoir 500 metres away for a swim and the main part 2 km away, with jet skiing, boating, water skiing and canoeing; Santiago do Cacém 15 minutes, Porto Covo beaches about 20 minutes and Vila Nova de Milfontes about 25 minutes away.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALERIA DE IMAGENS (COM AS EXTENSÕES EXATAS .JPG) */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-6 md:mb-12">
            <div>
              <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-2">Photo gallery</h2>
              <p className="text-stone-600 font-light text-sm">Bedrooms, living room, pool, porch and the 6 hectares of Monte do Pinheirinho.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link href="/en/book" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
                Check availability →
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4">
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-1.JPG" alt="Hallway of the Monte do Pinheirinho country house" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-2.JPG" alt="Double bedroom at Monte do Pinheirinho, Alentejo" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-3.JPG" alt="Bedroom at Monte do Pinheirinho near Santiago do Cacém" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-4.JPG" alt="Bedroom with a window over the Alentejo countryside" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-5.jpeg" alt="Exterior of the house at Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-6.jpeg" alt="Porch and hammock at Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-7.jpg" alt="Garden and pine trees at Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-8.jpg" alt="Private pool and sun loungers at Monte do Pinheirinho" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-9.jpg" alt="Pergola and lawn for celebrations in the Alentejo" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>
            <div className="relative w-full h-32 sm:h-40 md:h-56 border border-stone-200"><Image src="/galeria-10.jpg" alt="Porch of the country house in the Alentejo" fill sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" /></div>

            {FOTOS_MONTE.map((foto) => (
              <figure key={foto.file} className="border border-stone-200 bg-white">
                <div className="relative w-full h-32 sm:h-40 md:h-56">
                  <Image src={foto.src} alt={foto.altEn} title={foto.capEn} fill loading="lazy" sizes="(min-width: 1280px) 230px, (min-width: 768px) calc(20vw - 22px), calc(50vw - 28px)" className="object-cover" />
                </div>
                <figcaption className="px-2 py-1.5 text-[11px] leading-snug text-stone-600 font-light">{foto.capEn} — Monte do Pinheirinho</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA + LIGAÇÕES INTERNAS */}
      <section className="py-12 md:py-16 px-5 md:px-6 bg-stone-50 border-t border-stone-200 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4 md:mb-6 leading-snug">
            Countryside holiday, beaches 20 minutes away
          </h2>
          <p className="text-stone-600 font-light text-[15px] md:text-base leading-relaxed mb-7 md:mb-8">
            See what to do around the house — Porto Covo and Vila Nova de Milfontes beaches, Rota Vicentina trails, reservoirs and restaurants — and check availability for your dates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/en/book" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              See availability and rates
            </Link>
            <Link href="/en/region" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              Things to do in the region
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}