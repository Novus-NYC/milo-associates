import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { brand, c } from "@/lib/content";
export const size = { width: 1200, height: 630 };
export const alt = brand;
export const contentType = "image/png";
export default async function Image() {
  const data = await readFile(process.cwd() + "/src/fonts/share.woff");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff8e8",
        color: "#321b14",
        flexDirection: "column",
        fontFamily: "Display",
      }}
    >
      <svg
        width="460"
        height="240"
        viewBox="0 0 460 240"
        stroke="#321b14"
        strokeWidth="6"
        fill="#afdfed"
      >
        <path d="M18 195V23H309V79H366L400 134L440 146V195Z" />
        <path d="M332 95H360L380 134H332Z" fill="#321b14" />
        <path fill="#ffdb7a" d="M46 54H278V156H46Z" />
        {[50, 106, 162, 218].map((x) => (
          <path key={x} d={"M" + x + " 49h56v39q-28 29-56 0Z"} fill="#ffaf99" />
        ))}
        {[90, 360].map((x) => (
          <circle key={x} cx={x} cy="194" r="35" fill="#321b14" />
        ))}
      </svg>
      <div style={{ fontSize: 115, letterSpacing: -6 }}>{brand}</div>
      <div style={{ fontSize: 46 }}>
        {[c.tag, c.get, c.pun, c.end].join(" ")}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Display", data }] },
  );
}
