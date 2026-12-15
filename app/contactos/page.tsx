import { pageMetadata } from "../../lib/site";
import ContactosClient from "./ContactosClient";

export const metadata = pageMetadata({
  title: "Contactos | Monte do Pinheirinho, Santiago do Cacém",
  description: "Fale com o Monte do Pinheirinho, alojamento local em Santiago do Cacém, Alentejo: morada, mapa, email e formulário para pedidos de estadia, eventos e celebrações.",
  path: "/contactos",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

export default function Contactos() {
  return <ContactosClient />;
}
