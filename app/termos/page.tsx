import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Termos e Condições | Monte do Pinheirinho",
  description: "Termos e condições de reserva e estadia no Monte do Pinheirinho, alojamento local em Santiago do Cacém (Registo AL 38186/AL): horários, pagamento, caução e cancelamentos.",
  path: "/termos",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

export default function TermosCondicoes() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-6 py-10 md:py-16 w-full">
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-4 md:mb-8 text-center">Termos e Condições</h1>
        <p className="text-xs text-stone-500 text-center tracking-widest uppercase mb-8 md:mb-12">Registo AL: 38186/AL | Atualizado em Dezembro de 2026</p>

        <div className="space-y-8 md:space-y-12 font-light text-stone-600 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">1. Âmbito e Caraterísticas da Propriedade</h2>
            <p>
              O Monte do Pinheirinho é uma propriedade privada com 6 hectares situada em Foros do Malhão, 7540-401 Santiago do Cacém (Registo AL: 38186/AL). A casa de férias dispõe de 200 m², 5 quartos, 2 casas de banho, cozinha totalmente equipada e piscina exterior privada.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">2. Horários de Check-in e Check-out</h2>
            <p className="mb-2">
              <strong>Check-in:</strong> Realiza-se entre as 14:00 e as 19:30. É obrigatório informar a hora estimada de chegada com antecedência.
            </p>
            <p>
              <strong>Check-out:</strong> Realiza-se entre as 11:00 e as 13:00.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">3. Condições de Pagamento e Caução</h2>
            <p className="mb-3">
              As reservas diretas requerem a validação de disponibilidade e o pagamento do sinal acordado.
            </p>
            <p>
              É exigida uma <strong>caução reembolsável de 400€</strong> para acautelar eventuais danos na propriedade. Este valor é cobrado (habitualmente 7 dias antes da chegada) e será totalmente devolvido por transferência bancária até 7 dias após o check-out, após inspeção do espaço.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">4. Políticas de Cancelamento e Reembolso</h2>
            <p className="mb-3">
              <strong>Alojamento / Estadias:</strong> Cancelamento com mais de <strong>30 dias</strong> de antecedência face ao check-in: reembolso de <strong>100%</strong>. Entre <strong>15 e 30 dias</strong>: reembolso de <strong>50%</strong>. Com menos de <strong>15 dias</strong>: sem reembolso.
            </p>
            <p className="mb-3">
              <strong>Eventos:</strong> Para o bloqueio e garantia da data, é exigido o pagamento de um sinal de 50%. Os restantes 50% deverão ser liquidados até 30 dias antes do evento. Em caso de cancelamento com menos de <strong>45 dias</strong> de antecedência da data do evento, não haverá lugar a qualquer reembolso.
            </p>
            <p>
              <strong>Procedimento:</strong> Todos os pedidos de cancelamento devem ser efetuados formalmente através de contacto telefónico ou por correio eletrónico para os canais oficiais da propriedade.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">5. Segurança, Videovigilância e Privacidade</h2>
            <p className="mb-3">
              Para efeitos de proteção do património, prevenção de vandalismo (tendo em conta incidentes anteriores) e segurança da propriedade quando esta se encontra devoluta, o Monte do Pinheirinho dispõe de um sistema de alarme e de câmaras de videovigilância instaladas no exterior e no interior da casa.
            </p>
            <p>
              <strong>Garantia de Privacidade:</strong> O respeito pela privacidade dos nossos hóspedes é absoluto. Durante o período em que a propriedade se encontra alugada e ocupada, os sistemas de gravação das câmaras (exteriores e interiores) encontram-se rigorosamente desativados para fins de filmagem, garantindo a total confidencialidade da estadia. O sistema apenas permanece ativo para efeitos de ligação de emergência à GNR de Alvalade em caso de intrusão externa autorizada.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">6. Normas de Convivência e Ocupação</h2>
            <p>
              A propriedade destina-se ao descanso e lazer familiar. A tarifa diária inclui até <strong>10 hóspedes</strong>; o máximo é de <strong>12 hóspedes</strong>, com um acréscimo de <strong>75€ por noite por cada pessoa adicional</strong> (11.ª e 12.ª). Não é permitido fumar nos espaços interiores. <strong>Eventos:</strong> qualquer evento (festa, celebração, casamento ou reunião com pessoas além dos hóspedes alojados) tem de ser previamente comunicado e <strong>autorizado por escrito pela gestão</strong>. A tarifa diária de alojamento <strong>não inclui eventos</strong> — os eventos são sempre objeto de cotação à parte e de autorização prévia.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">7. Resolução de Litígios e Reclamações</h2>
            <p>
              Em caso de litígio, o consumidor pode recorrer à plataforma europeia de resolução de litígios em linha ou ao Livro de Reclamações Eletrónico oficial em <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="underline text-[#084063]">www.livroreclamacoes.pt</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}