import { notFound } from "next/navigation";
import {
  ALL_CHAKRAS,
  CHAKRA_REALMS,
  getChakraBySlug,
} from "@/data/chakras/archetypes";
import ChakraDetailClient from "@/components/ChakraDetailClient";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildPageMetadata,
  absoluteUrl,
  SITE_NAME,
  SITE_AUTHOR,
  truncate,
} from "@/lib/site";
import type { Metadata } from "next";

export function generateStaticParams() {
  return ALL_CHAKRAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const archetype = getChakraBySlug(slug);
  if (!archetype) return { title: "Not Found" };
  return buildPageMetadata({
    title: `${archetype.english} (${archetype.name}) - The Chakras`,
    description: truncate(archetype.description),
    path: `/chakras/archetype/${archetype.slug}`,
    ogImage: absoluteUrl(`/api/card/chakras/${archetype.slug}`),
    type: "article",
  });
}

export default async function ChakraArchetypePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const archetype = getChakraBySlug(slug);
  if (!archetype) notFound();

  const realm = CHAKRA_REALMS.find((r) => r.id === archetype.realm)!;
  const ordered = [...ALL_CHAKRAS].sort((a, b) => a.order - b.order);
  const below = ordered.find((c) => c.order === archetype.order - 1);
  const above = ordered.find((c) => c.order === archetype.order + 1);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${archetype.english} (${archetype.name}) - The Chakras`,
    description: archetype.description,
    about: archetype.name,
    url: absoluteUrl(`/chakras/archetype/${archetype.slug}`),
    isPartOf: { "@type": "WebSite", name: SITE_NAME },
    author: { "@type": "Person", name: SITE_AUTHOR },
    publisher: { "@type": "Person", name: SITE_AUTHOR },
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <ChakraDetailClient
        archetype={archetype}
        realm={realm}
        below={below}
        above={above}
        column={ordered}
      />
    </>
  );
}
