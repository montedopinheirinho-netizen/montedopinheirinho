import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from "../lib/site";
import { getSiteConfig } from "../lib/site-config-server";

export const metadata = pageMetadata({
  title: "Casa com Piscina perto de Porto Covo | Monte do Pinheirinho",
  description: "Casa toda e 6 ha só para o vosso grupo de 10–12, em Santiago do Cacém, a 20 min de Porto Covo e 1h30 de Lisboa. Reserva direta desde 550€/noite.",
  path: "/",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

const faqItems = [
  {
    question: "Quantas pessoas podem ficar no Monte do Pinheirinho?",
    answer:
      "A casa tem 5 quartos e 2 casas de banho e recebe grupos até 12 hóspedes: até 10 hóspedes estão incluídos no preço por noite e cada pessoa adicional tem um suplemento de 75€/noite.",
  },
  {
    question: "Alugam quartos ou partes da casa?",
    answer:
      "Não. Alugamos sempre a casa toda e o terreno de 6 hectares em exclusivo — nunca quartos nem partes da casa. Durante a vossa estadia, a casa, a piscina e todo o Monte são só para o vosso grupo.",
  },
  {
    question: "A piscina é privada?",
    answer:
      "Sim. A piscina exterior é privada e de uso exclusivo do seu grupo, tal como os 6 hectares de terreno, o relvado e o alpendre. A piscina não é aquecida.",
  },
  {
    question: "A que distância ficam as praias de Porto Covo e Vila Nova de Milfontes?",
    answer:
      "Porto Covo fica a cerca de 20 minutos de carro e Vila Nova de Milfontes a cerca de 25 minutos. Santiago do Cacém fica a 15 minutos e Sines a 30 minutos.",
  },
  {
    question: "Quanto tempo demora a chegar desde Lisboa?",
    answer:
      "Cerca de 1h30 de carro. O Monte fica em Foros do Malhão, 7540-401 Santiago do Cacém, no Alentejo Litoral.",
  },
  {
    question: "Quais são os horários de check-in e check-out?",
    answer:
      "O check-in realiza-se entre as 14:00 e as 19:30, com acolhimento presencial pela nossa equipa (indique a hora estimada de chegada), e o check-out entre as 11:00 e as 13:00.",
  },
  {
    question: "Servem pequeno-almoço? E animais de estimação?",
    answer:
      "Não servimos pequeno-almoço nem temos serviço incluído, mas deixamos sempre um cabaz de boas-vindas à chegada e a cozinha está totalmente equipada para os hóspedes, com churrasco no exterior. Se quiserem, podem contratar serviço opcional de empregada, cozinheira e limpeza durante a estadia. Não aceitamos animais de estimação. Temos bicicletas e berço para bebé disponíveis, ar condicionado na sala e aquecimentos em todos os quartos.",
  },
  {
    question: "Quanto custa a estadia e como reservo?",
    answer:
      "A reserva direta no nosso site começa nos 550€ por noite pela casa inteira (até 10 hóspedes incluídos; pessoa adicional 75€/noite), com preços por época no calendário. Há 15% de desconto em estadias de 7+ noites e 25% em estadias de um mês inteiro (29+ noites).",
  },
  {
    question: "Posso celebrar um casamento ou evento no Monte?",
    answer:
      "Sim. O relvado, o alpendre e a piscina recebem casamentos, aniversários e eventos de empresa até 250 pessoas, com alojamento na casa para até 12 hóspedes. O preço é sempre sob orçamento, conforme queiram só o espaço ou um pacote completo — peça o seu através dos contactos.",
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
            alt="Casa de campo do Monte do Pinheirinho com piscina, em Santiago do Cacém"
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
            {config.texts.heroSubtitlePt}
          </h2>
          
          <p className="text-white/85 font-light text-[11px] md:text-xs tracking-[0.14em] md:tracking-widest uppercase mb-8 md:mb-12 leading-relaxed">
            {config.texts.heroLinePt}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 w-full sm:w-auto">
            <Link href="/reservas" className="w-full sm:w-auto px-8 py-3.5 md:px-10 md:py-4 bg-white text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors">
              Reservar direto
            </Link>
            <Link href="/contactos" className="w-full sm:w-auto px-8 py-3.5 md:px-10 md:py-4 border border-white text-white text-xs font-medium tracking-[0.2em] uppercase hover:bg-white/10 transition-colors">
              Pedir Orçamento para Evento
            </Link>
          </div>
        </div>
      </section>

      {/* BARRA DE DESTAQUES RÁPIDOS (CONFIANÇA E ESCALA) */}
      <section className="bg-stone-50 py-7 md:py-10 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 text-center">
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">6 Hectares</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Privacidade Absoluta</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">5 Quartos</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Grupos até 12 Hóspedes</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">9.3 / 10</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Avaliação no Booking.com</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-light mb-1">1h30 de Lisboa</p>
            <p className="text-[10px] uppercase tracking-widest text-stone-600">Acesso Próximo</p>
          </div>
        </div>
      </section>

      {/* 2. SOBRE O ESPAÇO */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">Alojamento Local (AL: 38186/AL)</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-5 md:mb-8 leading-snug md:leading-tight">
              Casa de férias em Santiago do Cacém, entre o campo e o mar
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              No Monte do Pinheirinho, o tempo abranda. Este turismo rural de casa inteira exclusiva, com 200 m², 5 quartos e 2 casas de banho, acolhe famílias e grupos de 10 a 12 pessoas em seis hectares de privacidade absoluta — a apenas 20 minutos das praias de Porto Covo e 25 minutos de Vila Nova de Milfontes, na Costa Vicentina.
            </p>
            <Link href="/o-monte" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Conhecer a casa e os quartos →
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-100 shadow-sm">
              <Image src="/imagens/monte-do-pinheirinho-mesa-pergola-jarro-barro-santiago-do-cacem.jpg" alt="Mesa na pérgola com jarro de barro e rede no Monte do Pinheirinho, Santiago do Cacém, Alentejo" title="Mesa na pérgola" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXTERIORES E EVENTOS */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-200 shadow-sm">
              <Image src="/imagens/monte-do-pinheirinho-piscina-privada-casa-santiago-do-cacem.jpg" alt="Piscina privada com reflexo da casa de campo do Monte do Pinheirinho em Santiago do Cacém" title="Piscina privada e a casa" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">Lazer & Celebrações</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 leading-tight">
              Piscina privada, relvado e celebrações ao ar livre
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              Um relvado amplo à sombra dos pinheiros mansos, alpendre espaçoso e piscina exterior privada: o cenário para dias de férias sem pressas e também para casamentos, aniversários e eventos de empresa no Alentejo, com a casa por sua conta.
            </p>
            <Link href="/eventos" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Casamentos e eventos no Monte →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. A REGIÃO */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-7 md:gap-16 items-center">
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4">Localização Única</span>
            <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 leading-tight">
              O que fazer: praias, trilhos e vilas do Alentejo Litoral
            </h2>
            <p className="text-stone-600 leading-relaxed md:leading-loose font-light text-[15px] md:text-base mb-6 md:mb-8">
              Não tem de escolher entre campo e mar: trilhos da Rota Vicentina e barragens à porta de casa, Santiago do Cacém e as Ruínas Romanas de Miróbriga a 15 minutos, e as praias de Porto Covo, Vila Nova de Milfontes e Sines a 20–30 minutos.
            </p>
            <Link href="/regiao" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Guia da região: o que visitar →
            </Link>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative w-full h-64 sm:h-80 md:h-[500px] bg-stone-100 shadow-sm">
              <Image src="/foto-regiao.jpg" alt="Praia da Costa Vicentina perto de Porto Covo, Alentejo" fill sizes="(min-width: 1280px) 592px, (min-width: 768px) calc(50vw - 56px), calc(100vw - 48px)" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTEMUNHOS / PROVA SOCIAL */}
      <section className="py-12 md:py-24 px-5 md:px-6 bg-[#084063] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[10px] uppercase tracking-widest text-white/70 font-medium mb-4 block">Experiências Reais</span>
          <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-16">
            O Que Dizem os Nossos Hóspedes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 text-left">
            <div className="bg-white/5 p-5 md:p-8 border border-white/10 flex flex-col justify-between">
              <p className="font-light italic text-white/90 leading-relaxed mb-6">
                &ldquo;Uma verdadeira casa de família. Bem equipado e espaçoso. Muitas áreas diferentes para explorar e desfrutar.&rdquo;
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
          <span className="text-[10px] uppercase tracking-widest text-stone-600 font-medium mb-3 md:mb-4 block text-center">Guia local</span>
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-4 md:mb-6 text-center leading-snug">
            O que fazer no campo e à volta do Monte
          </h2>
          <p className="text-stone-600 font-light text-[15px] md:text-base leading-relaxed max-w-3xl mx-auto text-center mb-8 md:mb-12">
            Férias no Alentejo Litoral sem escolher entre campo e mar: manhãs de trilhos e barragens, tardes de praia na Costa Vicentina e jantares de gastronomia alentejana nas vilas vizinhas.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <Link href="/regiao#praias" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Praias de Porto Covo e Milfontes</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Praia Grande e Praia dos Buizinhos em Porto Covo (20 min), Ilha do Pessegueiro e as praias de rio e mar de Vila Nova de Milfontes (25 min).</p>
            </Link>
            <Link href="/regiao#trilhos" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Trilhos e barragens</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Caminhos de Santiago e Rota Vicentina junto ao Monte, caminhos de terra sossegados para passear, um braço da Barragem de Fonte Serne a 500 metros para tomar banho, e a parte principal a 2 km, com mota de água, barco, ski aquático e canoagem.</p>
            </Link>
            <Link href="/regiao#santiago" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Santiago do Cacém e Miróbriga</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Castelo medieval, Igreja Matriz e Ruínas Romanas de Miróbriga a 15 minutos, com supermercados e farmácias para a estadia.</p>
            </Link>
            <Link href="/regiao#onde-comer" className="border border-stone-200 bg-stone-50 p-5 md:p-6 hover:border-[#084063] transition-colors">
              <h3 className="text-base md:text-lg font-medium uppercase tracking-[0.12em] md:tracking-widest mb-2">Onde comer no Alentejo Litoral</h3>
              <p className="text-stone-600 font-light text-sm leading-relaxed">Peixe fresco em Porto Covo e Milfontes, migas e carne de porco alentejana no interior: as nossas recomendações de restaurantes.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 5C. PERGUNTAS FREQUENTES */}
      <section className="py-12 md:py-20 px-5 md:px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-8 md:mb-12 text-center leading-snug">
            Perguntas frequentes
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
            <Link href="/reservas" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#084063] pb-1 hover:text-[#084063]/70 transition-colors">
              Ver disponibilidade e preços →
            </Link>
          </p>
        </div>
      </section>

      {/* 6. CALL TO ACTION FINAL */}
      <section className="py-12 md:py-20 px-6 bg-stone-50 text-center border-t border-stone-200">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[1.35rem] leading-snug md:text-2xl md:text-3xl font-light uppercase tracking-[0.12em] md:tracking-widest mb-6">
            Pronto para umas férias no campo alentejano?
          </h2>
          <p className="text-stone-600 font-light mb-8 text-sm md:text-base">
            Consulte a disponibilidade e os preços por noite, ou peça um orçamento para o seu casamento ou evento no Alentejo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/reservas" className="px-8 py-3.5 md:px-10 md:py-4 bg-[#084063] text-white text-xs font-medium tracking-[0.2em] uppercase hover:opacity-90 transition-opacity">
              Fazer Pedido de Reserva
            </Link>
            <Link href="/contactos" className="px-8 py-3.5 md:px-10 md:py-4 border border-[#084063] text-[#084063] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#084063] hover:text-white transition-colors">
              Fale Connosco
            </Link>
          </div>
        </div>
      </section>

    </div>
    </>
  );
}