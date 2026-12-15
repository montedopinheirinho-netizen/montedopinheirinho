import { pageMetadata } from "../../lib/site";
import ContactosClient from "./ContactosClient";

export const metadata = pageMetadata({
  title: "Contactos e Como Chegar | Monte do Pinheirinho, Santiago do Cacém",
  description: "Contactos do Monte do Pinheirinho, casa de campo em Foros do Malhão, Santiago do Cacém, a 20 minutos de Porto Covo e 1h30 de Lisboa: morada, mapa, telefones, email e formulário para estadias e eventos.",
  path: "/contactos",
  image: "/foto-espaco.jpeg",
  imageAlt: "Casa de campo do Monte do Pinheirinho no Alentejo",
});

export default function Contactos() {
  return <ContactosClient />;
}
