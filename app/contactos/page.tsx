import { pageMetadata } from "../../lib/site";
import ContactosClient from "./ContactosClient";

export const metadata = pageMetadata({
  title: "Contactos | Monte do Pinheirinho, Santiago do Cacém",
  description: "Foros do Malhão, Santiago do Cacém, a 20 min de Porto Covo e 1h30 de Lisboa: morada, mapa, telefones e formulário para estadias e eventos.",
  path: "/contactos",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

export default function Contactos() {
  return <ContactosClient />;
}
