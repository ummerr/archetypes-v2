import { getChakraBySlug } from "@/data/chakras/archetypes";
import { renderOgCard, ogSize, ogContentType } from "@/lib/og-card";
import { ogTotem } from "@/lib/og-totems";
import { truncate } from "@/lib/site";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Chakra";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getChakraBySlug(slug)!;
  return renderOgCard({
    eyebrow: `Chakra ${a.order} · ${a.name}`,
    title: a.english,
    motto: a.motto,
    subtitle: truncate(a.description, 180),
    accent: a.accentColor,
    totem: ogTotem("chakras", slug, a.accentColor),
  });
}
