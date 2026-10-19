import { campingProse } from "./hub-prose/camping";
import { hutsProse } from "./hub-prose/huts";
import { freedomCampingProse } from "./hub-prose/freedom-camping";

/**
 * Hand-written prose for each data hub, keyed by hub id (see lib/data/hubs.json), one file per hub
 * kind in lib/hub-prose/.
 *
 * Written from that hub's own data record. scripts/audit-hubs.mjs fails the build if a paragraph
 * names a number or a proper noun that is not in the hub's record or in the `sources` it cites, so
 * any council, park or rule named here needs its official page listed in `sources`. It also fails
 * if a sentence shape is reused across hubs with only the names and numbers swapped.
 *
 * A hub without at least 250 words here is built but noindex (lib/hubs.ts).
 */
export type HubProse = {
  /** The section heading above the prose. Defaults to "About <hub name>". */
  heading?: string;
  paragraphs: string[];
  /** Official pages the prose relies on beyond the DOC data: council bylaws, DOC pages. */
  sources?: { label: string; url: string }[];
};

export const hubProse: Record<string, HubProse> = { ...campingProse, ...hutsProse, ...freedomCampingProse };
