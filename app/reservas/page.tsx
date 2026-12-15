import { pageMetadata } from "../../lib/site";
import ReservasClient from "./ReservasClient";

export const metadata = pageMetadata({
  title: "Reservas e Preços | Monte do Pinheirinho, Santiago do Cacém",
  description: "Consulte a disponibilidade e os preços por noite do Monte do Pinheirinho, casa de campo com piscina em Santiago do Cacém para até 12 hóspedes, e faça o seu pedido de reserva direta.",
  path: "/reservas",
  image: "/foto-piscina.jpeg",
  imageAlt: "Piscina exterior privada do Monte do Pinheirinho",
});

// O calendário tem de mostrar o mês atual real no HTML servido.
// Com renderização dinâmica, o mês inicial é calculado em cada pedido
// no servidor e passado ao componente cliente, sem mismatch de hidratação
// nem meses pré-renderizados desatualizados.
export const dynamic = "force-dynamic";

export default function Reservas() {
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
    />
  );
}
