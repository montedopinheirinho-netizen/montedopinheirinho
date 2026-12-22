import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../../lib/site";
import { getSiteConfig } from "../../lib/site-config-server";

export const metadata = pageMetadata({
  title: "Holiday Home near Porto Covo | Monte do Pinheirinho",
  description: "The whole house and 6 hectares, exclusively yours for 10–12 guests near Santiago do Cacém: 20 min from Porto Covo. Book direct from €550/night.",
  path: "/en",
  image: "/foto-espaco.jpeg",
  imageAlt: "Monte do Pinheirinho holiday home in the Alentejo countryside",
  locale: "en",
});

const faqItems = [
  {
    question: "How many people can stay at Monte do Pinheirinho?",
    answer:
      "The house has 5 bedrooms and 2 bathrooms and sleeps groups of up to 12 guests: up to 10 guests are included in the nightly rate and each extra guest is €75/night.",
  },
  {
    question: "Do you rent rooms or parts of the house?",
    answer:
      "No — we never rent rooms. You always rent the whole house and the 6-hectare grounds exclusively, so during your stay the house, the pool and the entire property are just for your group.",
  },
  {
    question: "Is the pool private?",
    answer:
      "Yes. The outdoor pool is private and for your group only, as are the 6 hectares of grounds, the lawn and the shaded porch. The pool is not heated.",
  },
  {
    question: "How far are the beaches of Porto Covo and Vila Nova de Milfontes?",
    answer:
      "Porto Covo is about 20 minutes by car and Vila Nova de Milfontes about 25 minutes. Santiago do Cacém is 15 minutes away and Sines 30 minutes.",
  },
  {
    question: "How long does it take to get here from Lisbon?",
    answer:
      "About 1h30 by car. The house is in Foros do Malhão, 7540-401 Santiago do Cacém, on the Alentejo coast.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in is between 2:00 pm and 7:30 pm, with a personal welcome from our team (please let us know your estimated arrival time), and check-out between 11:00 am and 1:00 pm.",
  },
  {
    question: "Do you serve breakfast? Are pets allowed?",
    answer:
      "We do not serve breakfast and no service is included, but we always leave a welcome basket on arrival and the kitchen is fully equipped for guests to cook, with a barbecue outside. If you wish, you can hire optional housekeeping, a cook and cleaning during your stay. Pets are not allowed. We do have bicycles and a baby cot available, air conditioning in the living room and heating in every bedroom.",
  },
  {
    question: "How much does a stay cost, and how do I book?",
    answer:
      "Booking direct on our website starts at €550 per night for the whole house (up to 10 guests included; extra guest €75/night), with seasonal rates on the calendar. Stays of 7+ nights get 15% off and stays of a full month (29+ nights) 25% off.",
  },
  {
    question: "Can we hold a wedding or event at the house?",
    answer:
      "Yes. The lawn, porch and pool host weddings, birthdays and corporate events for up to 250 guests, with accommodation in the house for up to 12. Pricing is always by quote, depending on whether you want the venue only or a complete package — ask us via the contact page.",
  },
];

export default async function Home() {
  const config = await getSiteConfig();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    <div className="flex flex-col w-full bg-white text-[#084063]">
      
      {/* 1. HERO SECTION APENAS COM TEXTO */}
      <section className="relative min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)] w-full flex items-center justify-center py-14 md:py-20">
        <div className="absolute inset-0 z-0 bg-[#084063]">
          <Image
            src="/foto-hero.png"
            alt="Monte do Pinheirinho holiday home with private pool near Santiago do Cacém, Alentejo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-black/40 z-10" />

        <div className="relative z-20 text-center px-5 sm:px-6 max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Nome da Propriedade em Texto Grande e Elegante (Sem imagem do logo) */}
          <h1 className="text-[1.9rem] sm:text-5xl md:text-7xl text-white font-light tracking-[0.14em] md:tracking-[0.2em] uppercase drop-shadow-lg mb-4 md:mb-6 leading-tight">
            Monte do Pinheirinho
          </h1>
          
          <div className="w-16 h-[1px] bg-white/60 mb-4 md:mb-6"></div>
          
          <h2 className="text-sm sm:text-base md:text-xl text-white/95 font-light tracking-[0.16em] md:tracking-[0.3em] uppercase drop-shadow-md mb-3 md:mb-5 leading-relaxed">
            {config.texts.heroSubtitleEn}
          </h2>
          
          <p className="text-white/85 font-light text-[11px] md:text-xs tracking-[0.14em] md:tracking-widest uppercase mb-8 md:mb-12 leading-relaxed">
            {config.texts.heroLineEn}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 w-full sm:w-auto">
            <Link href="/en/book" className="w-full sm:w-auto px-8 py-3.5 md:px-10 md:py-4 bg-white text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors">
              Book direct
            </Link>
            <Link href="/en/contact" className="w-full sm:w-auto px-8 py-3.5 md:px-10 md:py-4 border border-white text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/10 transition-colors">
              Ask for an event quote
            </Link>
          </div>
        </div>
      </section>

      {/* BARRA DE DESTAQUES RÁPIDOS (CONFIANÇA E ESCALA) */}
      <section className="bg-stone-50 py-7 md:py-10 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 text-center">
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">6 Hectares</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Complete privacy</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">5 Bedrooms</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Groups of up to 12 guests</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">9.3 / 10</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Rated on Booking.com</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">1h30 from Lisbon</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Easy to reach</p>
          </div>
        </div>
      </section>

      {/* 2. SOBRE O ESPAÇO */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">Licensed local accommodation (AL: 38186/AL)</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-5 md:mb-8 leading-snug md:leading-tight">
              A country house in Santiago do Cacém, between countryside and sea
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              At Monte do Pinheirinho, time slows down. This exclusive whole-house holiday home — 200 m², 5 bedrooms and 2 bathrooms — welcomes families and groups of 10 to 12 in six hectares of complete privacy, just 20 minutes from the beaches of Porto Covo and 25 minutes from Vila Nova de Milfontes, on the Costa Vicentina.
            </p>
            <Link href="/en/the-house" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Explore the house and bedrooms →
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-100 shadow-sm">
              <Image src="/imagens/monte-do-pinheirinho-mesa-pergola-jarro-barro-santiago-do-cacem.jpg" alt="Table under the pergola with a clay jug and hammock at Monte do Pinheirinho, Santiago do Cacém, Alentejo" title="Table under the pergola" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXTERIORES E EVENTOS */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-200 shadow-sm">
              <Image src="/imagens/monte-do-pinheirinho-piscina-privada-casa-santiago-do-cacem.jpg" alt="Private pool reflecting the Monte do Pinheirinho country house in Santiago do Cacém" title="Private pool and the house" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">Pool days & celebrations</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 leading-tight">
              Private pool, lawn and outdoor celebrations
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              A wide lawn in the shade of stone pines, a generous porch and a private outdoor pool: made for unhurried holiday days, and for intimate weddings, birthdays and corporate events in the Alentejo — with the whole house to yourselves.
            </p>
            <Link href="/en/events" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Weddings and events at the house →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. A REGIÃO */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">A unique location</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 leading-tight">
              Things to do: beaches, trails and Alentejo coast villages
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              No need to choose between countryside and sea: Rota Vicentina trails and reservoirs on your doorstep, Santiago do Cacém and the Roman ruins of Miróbriga 15 minutes away, and the beaches of Porto Covo, Vila Nova de Milfontes and Sines within 20–30 minutes.
            </p>
            <Link href="/en/region" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Regional guide: what to visit →
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-100 shadow-sm">
              <Image src="/foto-regiao.jpg" alt="Costa Vicentina beach near Porto Covo, Alentejo" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTEMUNHOS / PROVA SOCIAL */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-[#084063] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] uppercase tracking-widest text-white/70 font-medium mb-4 block">Real guest experiences</span>
          <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-16">
            What our guests say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 text-left">
            <div className="bg-white/5 p-5 md:p-8 border border-white/10 flex flex-col justify-between">
              <p className="font-light italic text-white/90 leading-relaxed mb-6">
                &ldquo;A real family house. Well equipped and spacious. Lots of different areas to explore and enjoy.&rdquo;
              </p>
              <div className="text-xs tracking-widest uppercase text-white/75">
                — Jason <span className="text-white/75 font-normal">/ Portugal</span>
              </div>
            </div>

            <div className="bg-white/5 p-5 md:p-8 border border-white/10 flex flex-col justify-between">
              <p className="font-light italic text-white/90 leading-relaxed mb-6">
                &ldquo;Très calme, bel environnement, des hôtes attentionnés avec un petit panier d&apos;accueil à l&apos;arrivée, uma grande maison bien équipée et propre.&rdquo;
              </p>
              <div className="text-xs tracking-widest uppercase text-white/75">
                — Christelle <span className="text-white/75 font-normal">/ França</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 5B. O QUE FAZER À VOLTA DO MONTE */}
      <section className="py-12 md:py-20 px-5 md:px-6 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4 block text-center">Local guide</span>
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4 md:mb-6 text-center leading-snug">
            Things to do in the countryside around the house
          </h2>
          <p className="text-stone-600 font-light text-[15px] md:text-base leading-relaxed max-w-3xl mx-auto text-center mb-8 md:mb-12">
            A holiday on the Alentejo coast without choosing between countryside and sea: mornings on trails and by the reservoirs, afternoons on Costa Vicentina beaches and evenings of Alentejo food in the nearby villages.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <Link href="/en/region#beaches" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Beaches of Porto Covo and Milfontes</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Praia Grande and Praia dos Buizinhos in Porto Covo (20 min), Pessegueiro Island and the river and sea beaches of Vila Nova de Milfontes (25 min).</p>
            </Link>
            <Link href="/en/region#trails" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Trails and reservoirs</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Camino de Santiago and Rota Vicentina trails by the house, quiet dirt tracks for walks, an arm of Fonte Serne reservoir 500 metres away for a swim, and the main part 2 km away, with jet skiing, boating, water skiing and canoeing.</p>
            </Link>
            <Link href="/en/region#santiago" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Santiago do Cacém and Miróbriga</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Medieval castle, parish church and the Roman ruins of Miróbriga 15 minutes away, with supermarkets and pharmacies for your stay.</p>
            </Link>
            <Link href="/en/region#where-to-eat" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Where to eat on the Alentejo coast</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Fresh fish in Porto Covo and Milfontes, migas and Alentejo pork inland: our restaurant recommendations.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 5C. PERGUNTAS FREQUENTES */}
      <section className="py-12 md:py-20 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-12 text-center leading-snug">
            Frequently asked questions
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 md:gap-y-10">
            {faqItems.map((item) => (
              <div key={item.question}>
                <dt className="font-medium text-[15px] md:text-base mb-1.5">{item.question}</dt>
                <dd className="text-stone-600 font-light text-sm md:text-[15px] leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="text-center mt-8 md:mt-12">
            <Link href="/en/book" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              See availability and rates →
            </Link>
          </p>
        </div>
      </section>

      {/* 6. CALL TO ACTION FINAL */}
      <section className="py-12 md:py-20 px-6 bg-stone-50 text-center border-t border-stone-200">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">
            Ready for a countryside holiday in the Alentejo?
          </h2>
          <p className="text-stone-600 font-light mb-8 text-sm md:text-base">
            Check availability and nightly rates, or ask for a quote for your wedding or event in the Alentejo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/en/book" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              Book direct
            </Link>
            <Link href="/en/contact" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              Contact us
            </Link>
          </div>
        </div>
      </section>

    </div>
    </>
  );
}