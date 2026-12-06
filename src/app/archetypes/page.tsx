import { Suspense } from "react";
import { buildPageMetadata } from "@/lib/site";
import IndexView from "./IndexView";

export const metadata = buildPageMetadata({
  title: "All Archetypes — Index",
  description:
    "Ninety-four archetypes across eight systems - Jungian, Enneagram, KWML, Myers-Briggs, Hero's Journey, Tarot, Astrology, and the Chakras. Browse, group, and search the whole field.",
  path: "/archetypes",
});

export default function ArchetypesIndexPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <IndexView />
    </Suspense>
  );
}
