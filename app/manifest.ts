import type { MetadataRoute } from "next";
import { SITE_NAME } from "../lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Alojamento Local em Santiago do Cacém`,
    short_name: SITE_NAME,
    description:
      "Casa de campo exclusiva com 6 hectares, 5 quartos e piscina privada em Santiago do Cacém, Alentejo.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#084063",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
