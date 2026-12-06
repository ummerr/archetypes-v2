import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Chakras - The Seven Centers",
  description:
    "Seven lotuses on the spine, root to crown, read as a developmental psychology of the body - Jung's 1932 Kundalini seminar and Judith's excess/deficiency model, with the Western composite's history stated plainly.",
  path: "/chakras",
});

export default function ChakrasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
