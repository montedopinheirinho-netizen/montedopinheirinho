import { ImageResponse } from "next/og";
import { ICON_IMAGE_DATA_URI } from "../lib/icon-image";

// Favicon: painel de azulejos do Monte do Pinheirinho, quadrado 192x192.
// 192px chega para separadores/manifest e pesa ~1/6 do PNG de 512px
// (~414 KB em produção), porque a imagem fonte tem 320px de largura.
export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#faf8f0",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ICON_IMAGE_DATA_URI} alt="" width={192} height={140} />
      </div>
    ),
    { ...size },
  );
}
