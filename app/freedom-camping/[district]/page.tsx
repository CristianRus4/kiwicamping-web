import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPage } from "@/components/hub-page";
import { hubMetadata } from "@/lib/hub-pages";
import { getHub, hubsOfKind } from "@/lib/hubs";

export const dynamicParams = false;

/** Built hubs only (lib/hubs.ts hubGate); noindexed ones are built for visitors but kept out of search. */
export function generateStaticParams() {
  return hubsOfKind("freedom-camping").map((hub) => ({ district: hub.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ district: string }> }): Promise<Metadata> {
  const hub = getHub("freedom-camping", (await params).district);
  return hub ? hubMetadata(hub) : {};
}

export default async function Page({ params }: { params: Promise<{ district: string }> }) {
  const hub = getHub("freedom-camping", (await params).district);
  if (!hub) notFound();
  return <HubPage hub={hub} />;
}
