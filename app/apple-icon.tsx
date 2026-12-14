import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// iOS home-screen icon, rendered once at build time from the same lotus as app/icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
// The site is a static export: render this once at build time.
export const dynamic = "force-static";

export default async function AppleIcon() {
  const svg = await readFile(join(process.cwd(), "app", "icon.svg"), "utf8");
  // iOS applies its own rounded mask, so fill the square edge to edge.
  const fullBleed = svg.replace('rx="14"', 'rx="0"');
  const src = `data:image/svg+xml;base64,${Buffer.from(fullBleed).toString("base64")}`;

  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} width={size.width} height={size.height} alt="" />
    ),
    size,
  );
}
