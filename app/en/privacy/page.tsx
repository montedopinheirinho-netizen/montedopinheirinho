import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Monte do Pinheirinho",
  description: "Privacy policy for Monte do Pinheirinho, licensed local accommodation in Santiago do Cacém: what personal data we collect in booking and contact enquiries and your rights under the GDPR.",
  path: "/en/privacy",
  locale: "en",
  image: "/foto-espaco.jpeg",
  imageAlt: "Monte do Pinheirinho holiday home in the Alentejo",
});

export default function PoliticaPrivacidade() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-6 py-10 md:py-16 w-full">
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-4 md:mb-8 text-center">Privacy Policy</h1>
        <p className="text-xs text-stone-500 text-center tracking-widest uppercase mb-8 md:mb-12">In accordance with the GDPR (General Data Protection Regulation)</p>

        <div className="space-y-8 md:space-y-12 font-light text-stone-600 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">1. Data controller</h2>
            <p>
              Monte do Pinheirinho is the controller of the personal data collected through this website, ensuring its full confidentiality and security in compliance with the General Data Protection Regulation (GDPR).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">2. Data collection and purposes</h2>
            <p className="mb-3">
              We collect only the data strictly necessary (name, email, mobile phone, stay dates and preferences) through our booking and contact forms.
            </p>
            <p>
              This data is used exclusively for:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Managing booking requests and communicating directly with guests;</li>
              <li>Sending stay confirmations and operational notifications;</li>
              <li>Complying with tax and local accommodation legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">3. Data sharing and retention</h2>
            <p>
              The data collected is stored securely in encrypted databases (Supabase) and is not sold or shared with third parties. Records are kept only for the period strictly necessary to fulfil the purposes indicated or legal requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">4. Your rights</h2>
            <p>
              Under applicable law, data subjects have the right to access, rectify or request deletion of their personal data at any time. To exercise these rights, simply email <a href="mailto:montedopinheirinho@gmail.com" className="underline text-[#084063]">montedopinheirinho@gmail.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}