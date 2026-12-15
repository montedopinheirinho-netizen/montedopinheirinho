import { pageMetadata } from "../../../lib/site";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Monte do Pinheirinho",
  description: "Booking and stay terms for Monte do Pinheirinho, licensed local accommodation in Santiago do Cacém (AL 38186/AL): check-in times, payment, security deposit and cancellations.",
  path: "/en/terms",
  locale: "en",
  image: "/foto-espaco.jpeg",
  imageAlt: "Monte do Pinheirinho holiday home in the Alentejo",
});

export default function TermosCondicoes() {
  return (
    <div className="flex flex-col w-full bg-white text-[#084063] min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-6 py-10 md:py-16 w-full">
        <h1 className="text-2xl md:text-3xl font-light tracking-[0.12em] md:tracking-widest uppercase mb-4 md:mb-8 text-center">Terms & Conditions</h1>
        <p className="text-xs text-stone-500 text-center tracking-widest uppercase mb-8 md:mb-12">Local accommodation licence: 38186/AL | Updated August 2026</p>

        <div className="space-y-8 md:space-y-12 font-light text-stone-600 leading-relaxed text-sm">
          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">1. Scope and property details</h2>
            <p>
              Monte do Pinheirinho is a private 6-hectare property in Foros do Malhão, 7540-401 Santiago do Cacém (local accommodation licence AL: 38186/AL). The holiday home has 200 m², 5 bedrooms, 2 bathrooms, a fully equipped kitchen and a private outdoor pool.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">2. Check-in and check-out times</h2>
            <p className="mb-2">
              <strong>Check-in:</strong> between 2:00 pm and 7:30 pm. Please let us know your estimated arrival time in advance.
            </p>
            <p>
              <strong>Check-out:</strong> between 11:00 am and 1:00 pm.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">3. Payment and security deposit</h2>
            <p className="mb-3">
              Direct bookings require availability confirmation and payment of the agreed deposit.
            </p>
            <p>
              A <strong>refundable security deposit of €400</strong> is required against possible damage to the property. It is charged (usually 7 days before arrival) and fully refunded by bank transfer within 7 days after check-out, following inspection of the property.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">4. Cancellation and refund policy</h2>
            <p className="mb-3">
              <strong>Stays:</strong> bookings may be cancelled free of charge up to <strong>30 days before</strong> check-in, with a full refund. Cancellations made less than 30 days in advance are not refundable.
            </p>
            <p className="mb-3">
              <strong>Events:</strong> to block and guarantee the date, a 50% deposit is required. The remaining 50% is due up to 30 days before the event. Cancellations made less than <strong>45 days</strong> before the event date are not refundable.
            </p>
            <p>
              <strong>Procedure:</strong> all cancellation requests must be made formally by phone or email through the property’s official channels.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">5. Security, CCTV and privacy</h2>
            <p className="mb-3">
              To protect the property, prevent vandalism (following previous incidents) and secure the house while it is unoccupied, Monte do Pinheirinho has an alarm system and CCTV cameras installed outside and inside the house.
            </p>
            <p>
              <strong>Privacy guarantee:</strong> our guests’ privacy is absolute. While the property is rented and occupied, the camera recording systems (outside and inside) are strictly disabled for filming purposes, ensuring complete confidentiality during your stay. The system only remains active for the emergency connection to the GNR police in Alvalade in the event of an external intrusion.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">6. House rules and occupancy</h2>
            <p>
              The property is intended for rest, family leisure and duly planned events authorised by management. Smoking is not permitted indoors. The number of guests staying may not exceed the maximum contracted occupancy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-medium uppercase tracking-wider text-[#084063] mb-4">7. Dispute resolution and complaints</h2>
            <p>
              In the event of a dispute, consumers may use the European online dispute resolution platform or the official electronic complaints book at <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="underline text-[#084063]">www.livroreclamacoes.pt</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}