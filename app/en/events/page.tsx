import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../../../lib/site";
import EpicoSeal from "../../../components/EpicoSeal";

export const metadata = pageMetadata({
  title: "Wedding Venue for 250 in the Alentejo | Monte do Pinheirinho",
  description: "Weddings and events for up to 250 guests across 6 exclusive hectares near Santiago do Cacém, with accommodation for 12. Pricing by quote.",
  path: "/en/events",
  locale: "en",
  image: "/foto-piscina.jpeg",
  imageAlt: "Pool and lawn at Monte do Pinheirinho, wedding venue in the Alentejo",
});

export default function Eventos() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      <section className="px-5 md:px-6 py-10 md:py-24 text-center max-w-4xl mx-auto">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-stone-600 font-medium mb-4 block">
          Weddings and celebrations in the countryside
        </span>
        <h1 className="text-[1.65rem] leading-tight md:text-5xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 leading-tight">
          Weddings and events for up to 250 guests in the Alentejo
        </h1>
        <div className="w-12 h-[1px] bg-[#084063] mx-auto mb-8"></div>
        <p className="text-stone-600 font-light leading-relaxed text-sm md:text-base max-w-2xl mx-auto">
          Six hectares of complete privacy near Santiago do Cacém, with a lawn, shaded porch and private pool: the setting for weddings, birthdays and corporate events for up to 250 guests, away from the city, 20 minutes from Porto Covo beaches and 1h30 from Lisbon. Pricing is always by quote — venue only or a complete package, as you prefer.
        </p>
      </section>

      <section className="bg-stone-50 border-t border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="h-72 md:h-64 sm:h-80 md:h-[500px] w-full relative">
            {/* Atualizado para eventos-casamento.png */}
            <Image src="/eventos-casamento.png" alt="Outdoor wedding table at Monte do Pinheirinho, Alentejo" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Weddings and private celebrations</h2>
            <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
              From intimate christenings and baby showers to countryside weddings and private dinners under the stars. The wide lawn hosts elegant marquees and late-afternoon cocktails by the pool, and the house sleeps up to 12 guests in 5 bedrooms.
            </p>
            <Link href="/en/contact" className="text-xs uppercase tracking-widest font-medium border-b border-[#084063] pb-1 self-start hover:text-blue-700 transition-colors">
              Ask for a quote
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-white">
          <div className="p-6 sm:p-10 md:p-20 flex flex-col justify-center order-last md:order-first">
            <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">Corporate events and team building</h2>
            <p className="text-stone-600 font-light text-sm md:text-base leading-relaxed mb-6">
              For companies looking to strengthen bonds or stage brand activations, the six hectares allow team-building activities, outdoor meetings and accommodation for the team in 5 bedrooms.
            </p>
            <Link href="/en/contact" className="text-xs uppercase tracking-widest font-medium border-b border-[#084063] pb-1 self-start hover:text-blue-700 transition-colors">
              Plan a corporate event
            </Link>
          </div>
          <div className="h-72 md:h-64 sm:h-80 md:h-[500px] w-full relative order-first md:order-last">
            {/* Atualizado para eventos-corporate.png */}
            <Image src="/eventos-corporate.png" alt="Table set for a corporate event at Monte do Pinheirinho" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* PORQUÊ O MONTE + CTA */}
      <section className="py-12 md:py-20 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6 md:mb-10 leading-snug">
            Why celebrate at Monte do Pinheirinho
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-left mb-8 md:mb-12">
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Complete exclusivity:</strong> the whole house and 6 hectares just for your event, for up to 250 guests, with no other guests and no neighbours nearby. Pricing by quote.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Stay on site:</strong> a 5-bedroom house sleeping up to 12, ideal for the couple, family or team.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Between countryside and sea:</strong> Porto Covo beaches 20 minutes away and Vila Nova de Milfontes 25 minutes, for the wedding weekend.</li>
            <li className="bg-white border border-stone-200 p-5 md:p-6 text-stone-600 font-light text-sm md:text-[15px] leading-relaxed"><strong className="text-[#084063] font-medium">Close to Lisbon:</strong> about 1h30 by car to Santiago do Cacém, on the Alentejo coast.</li>
          </ul>
          <div className="mb-8 md:mb-10 flex flex-col items-center gap-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-stone-500">In partnership with Épico Eventos</p>
            <EpicoSeal locale="en" caption="Monte do Pinheirinho on Épico Eventos" />
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
            <Link href="/en/contact" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              Ask for an event quote
            </Link>
            <Link href="/en/the-house" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              Explore the house
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}