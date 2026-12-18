import { FOTOS_MONTE } from "./fotos";

// Galeria única do Monte (O Monte / The House), sem fotografias repetidas.
// As fotos novas do Francisco (lib/fotos.ts) substituem as antigas equivalentes
// (galeria-1 corredor, galeria-3 quarto de madeira, galeria-6 casa vista da
// pérgola e galeria-9 pérgola no jardim saíram por duplicadas).
// Ordem: exterior/piscina → pérgola/jardim → interior/quartos → noite/barragem.
export type FotoGaleria = {
  src: string;
  altPt: string;
  altEn: string;
  capPt: string;
  capEn: string;
};

const nova = (file: string): FotoGaleria => {
  const f = FOTOS_MONTE.find((x) => x.file === file)!;
  return { src: f.src, altPt: f.altPt, altEn: f.altEn, capPt: f.capPt, capEn: f.capEn };
};

export const GALERIA_MONTE: FotoGaleria[] = [
  nova("monte-do-pinheirinho-piscina-privada-casa-santiago-do-cacem.jpg"),
  nova("monte-do-pinheirinho-pergola-piscina-jardim-alentejo.jpg"),
  nova("monte-do-pinheirinho-piscina-caminho-pedras-alentejo.jpg"),
  {
    src: "/galeria-8.jpg",
    altPt: "Piscina privada com espreguiçadeiras e chapéu de sol no Monte do Pinheirinho, Santiago do Cacém, Alentejo",
    altEn: "Private pool with sun loungers and parasol at Monte do Pinheirinho, Santiago do Cacém, Alentejo",
    capPt: "Piscina e espreguiçadeiras",
    capEn: "Pool and sun loungers",
  },
  nova("monte-do-pinheirinho-casa-vista-pergola-santiago-do-cacem.jpg"),
  {
    src: "/galeria-5.jpeg",
    altPt: "Jardim entre pinheiros mansos nos 6 hectares do Monte do Pinheirinho, Santiago do Cacém",
    altEn: "Garden among stone pines in the 6 hectares of Monte do Pinheirinho, Santiago do Cacém",
    capPt: "Jardim entre pinheiros",
    capEn: "Garden among the pines",
  },
  nova("monte-do-pinheirinho-pergola-jardim-pinheiros-santiago-do-cacem.jpg"),
  {
    src: "/galeria-7.jpg",
    altPt: "Sofás e rede de descanso à sombra da pérgola no Monte do Pinheirinho, Alentejo",
    altEn: "Sofas and hammock in the shade of the pergola at Monte do Pinheirinho, Alentejo",
    capPt: "Descanso à sombra da pérgola",
    capEn: "Resting in the pergola shade",
  },
  nova("monte-do-pinheirinho-mesa-pergola-jarro-barro-santiago-do-cacem.jpg"),
  nova("monte-do-pinheirinho-varanda-mesa-grande-alentejo.jpg"),
  {
    src: "/galeria-10.jpg",
    altPt: "Alpendre da casa de campo do Monte do Pinheirinho com sofá e vista para o jardim, Alentejo",
    altEn: "Porch of the Monte do Pinheirinho country house with sofa and garden view, Alentejo",
    capPt: "Alpendre da casa",
    capEn: "House porch",
  },
  nova("monte-do-pinheirinho-quarto-cama-madeira-alentejo.jpg"),
  nova("monte-do-pinheirinho-quarto-colcha-azul-santiago-do-cacem.jpg"),
  {
    src: "/galeria-2.JPG",
    altPt: "Quarto de casal com cabeceira pintada na casa de campo Monte do Pinheirinho, Santiago do Cacém",
    altEn: "Double bedroom with painted headboard at Monte do Pinheirinho country house, Santiago do Cacém",
    capPt: "Quarto de casal",
    capEn: "Double bedroom",
  },
  nova("monte-do-pinheirinho-corredor-quartos-casa-campo.jpg"),
  {
    src: "/galeria-4.JPG",
    altPt: "Casa de banho com banheira e janela para o campo na casa do Monte do Pinheirinho, Alentejo",
    altEn: "Bathroom with bath and countryside window at Monte do Pinheirinho house, Alentejo",
    capPt: "Casa de banho",
    capEn: "Bathroom",
  },
  nova("monte-do-pinheirinho-piscina-iluminada-noite-alentejo.jpg"),
  nova("monte-do-pinheirinho-casa-noite-lanternas-santiago-do-cacem.jpg"),
  nova("barragem-fonte-serne-por-do-sol-perto-monte-do-pinheirinho.jpg"),
];
