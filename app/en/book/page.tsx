import { pageMetadata } from "../../../lib/site";
import ReservasClient from "../../reservas/ReservasClient";
import { getSiteConfig } from "../../../lib/site-config-server";

export const metadata = pageMetadata({
  title: "Book Direct & Nightly Rates | Monte do Pinheirinho",
  description: "Availability and rates for the whole house with private pool near Santiago do Cacém, sleeping up to 12. Book direct from €550/night.",
  path: "/en/book",
  locale: "en",
  image: "/foto-piscina.jpeg",
  imageAlt: "Private outdoor pool at Monte do Pinheirinho",
});

// O calendário tem de mostrar o mês atual real no HTML servido.
// Com renderização dinâmica, o mês inicial é calculado em cada pedido
// no servidor e passado ao componente cliente, sem mismatch de hidratação
// nem meses pré-renderizados desatualizados.
export const dynamic = "force-dynamic";

export default async function Reservas() {
  const config = await getSiteConfig();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const value = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  const year = value("year");
  const month = value("month");
  const day = value("day");
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <ReservasClient
      initialYear={year}
      initialMonth={month - 1}
      initialToday={`${year}-${pad(month)}-${pad(day)}`}
      config={config}
      locale="en"
    />
  );
}
