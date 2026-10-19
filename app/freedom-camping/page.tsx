import { HubIndex } from "@/components/hub-index";
import { hubIndexMetadata } from "@/lib/hub-pages";

export const metadata = hubIndexMetadata("freedom-camping");

export default function Page() {
  return <HubIndex kind="freedom-camping" />;
}
