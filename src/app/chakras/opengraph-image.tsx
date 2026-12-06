import { renderSystemOgCard, ogSize, ogContentType } from "@/lib/og-card";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Chakras - The Seven Centers";

export default async function Image() {
  return renderSystemOgCard("chakras");
}
