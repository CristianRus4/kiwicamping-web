import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPage } from "@/components/hub-page";
import { hubMetadata } from "@/lib/hub-pages";
import { getHub, hubsOfKind } from "@/lib/hubs";

export const dynamicParams = false;

/** Built hubs only (lib/hubs.ts hubGate); noindexed ones are built for visitors but kept out of search. */
export function generateStaticParams() {
  return hubsOfKind("camping").map((hub) => ({ region: hub.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const hub = getHub("camping", (await params).region);
  return hub ? hubMetadata(hub) : {};
}

export default async function Page({ params }: { params: Promise<{ region: string }> }) {
  const hub = getHub("camping", (await params).region);
  if (!hub) notFound();
  return <HubPage hub={hub} />;
}
