import { ImageResponse } from "next/og";
import { ICON_IMAGE_DATA_URI } from "../lib/icon-image";

// Favicon: painel de azulejos do Monte do Pinheirinho, quadrado 512x512.
export const size = { width: 512, height: 512 };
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
        <img src={ICON_IMAGE_DATA_URI} alt="" width={512} height={374} />
      </div>
    ),
    { ...size },
  );
}
