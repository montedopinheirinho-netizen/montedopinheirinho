import { pageMetadata } from "../../../lib/site";
import ContactosClient from "../../contactos/ContactosClient";

export const metadata = pageMetadata({
  title: "Contact Us and How to Get Here | Monte do Pinheirinho, Alentejo",
  description: "Contact Monte do Pinheirinho, a holiday home in Foros do Malhão, Santiago do Cacém, 20 minutes from Porto Covo and 1h30 from Lisbon: address, map, phone, email and enquiry form for stays and events.",
  path: "/en/contact",
  locale: "en",
  image: "/foto-espaco.jpeg",
  imageAlt: "Monte do Pinheirinho holiday home in the Alentejo",
});

export default function Contactos() {
  return <ContactosClient locale="en" />;
}
