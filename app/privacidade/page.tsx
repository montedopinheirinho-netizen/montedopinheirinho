import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Política de Privacidade | Monte do Pinheirinho",
  description: "Política de privacidade do Monte do Pinheirinho, alojamento local em Santiago do Cacém: que dados pessoais recolhemos nos pedidos de reserva e contacto e quais são os seus direitos ao abrigo do RGPD.",
  path: "/privacidade",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

export default function PoliticaPrivacidade() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-6 py-10 md:py-16 w-full">
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-4 md:mb-8 text-center">Política de Privacidade</h1>
        <p className="text-xs text-stone-500 text-center tracking-widest uppercase mb-8 md:mb-12">Em conformidade com o RGPD (Regulamento Geral de Proteção de Dados)</p>

        <div className="space-y-8 md:space-y-12 font-light text-stone-600 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">1. Responsável pelo Tratamento</h2>
            <p>
              O Monte do Pinheirinho é o responsável pelo tratamento dos dados pessoais recolhidos através deste website, garantindo a sua total confidencialidade e segurança em cumprimento do Regulamento Geral de Proteção de Dados (RGPD).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">2. Recolha e Finalidade dos Dados</h2>
            <p className="mb-3">
              Recolhemos dados estritamente necessários (nome, email, telemóvel, datas de estadia e preferências) através dos nossos formulários de reserva e contacto.
            </p>
            <p>
              Estes dados são utilizados exclusivamente para:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Gestão de pedidos de reserva e comunicação direta com o cliente;</li>
              <li>Envio de confirmações de estadia e notificações operacionais;</li>
              <li>Cumprimento de obrigações legais fiscais e de alojamento local.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">3. Partilha e Conservação de Dados</h2>
            <p>
              Os dados recolhidos são armazenados de forma segura em bases de dados encriptadas (Supabase) e não são comercializados ou cedidos a terceiros. Os registos são conservados apenas durante o período estritamente necessário para cumprir as finalidades indicadas ou exigências legais.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">4. Direitos do Utilizador</h2>
            <p>
              Nos termos da lei aplicável, o titular dos dados tem o direito de aceder, retificar ou solicitar a eliminação dos seus dados pessoais a qualquer momento. Para exercer estes direitos, basta enviar um email direto para <a href="mailto:montedopinheirinho@gmail.com" className="underline text-[#084063]">montedopinheirinho@gmail.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}