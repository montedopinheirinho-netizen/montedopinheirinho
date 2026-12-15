import { ImageResponse } from "next/og";
import { ICON_IMAGE_DATA_URI } from "../lib/icon-image";

// Apple touch icon: mesmo painel de azulejos, quadrado 180x180.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
        <img src={ICON_IMAGE_DATA_URI} alt="" width={180} height={132} />
      </div>
    ),
    { ...size },
  );
}
