import { pageMetadata } from "../../../lib/site";
import ContactosClient from "../../contactos/ContactosClient";

export const metadata = pageMetadata({
  title: "Contact Us | Monte do Pinheirinho, Alentejo",
  description: "Foros do Malhão, Santiago do Cacém, 20 min from Porto Covo and 1h30 from Lisbon: address, map, phone and enquiry form for stays and events.",
  path: "/en/contact",
  locale: "en",
  image: "/foto-espaco.jpeg",
  imageAlt: "Monte do Pinheirinho holiday home in the Alentejo",
});

export default function Contactos() {
  return <ContactosClient locale="en" />;
}
