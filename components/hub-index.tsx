import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AppCta } from "@/components/app-cta";
import { mainData } from "@/lib/analytics";
import { docAttribution, formatDataDate, hubCta, hubGuide, hubIndexGroups, hubIndexPath, hubIndexSchema, hubPageKinds, isHubIndexIndexable, kindAsOf, kindCopy, type HubPageKind } from "@/lib/hub-pages";
import { getHub, hubsOfKind } from "@/lib/hubs";

const countLine = (kind: HubPageKind, slug: string) => {
  const hub = getHub(kind, slug)!;
  const copy = kindCopy[kind];
  return `${hub.placeCount} ${hub.placeCount === 1 ? copy.one : copy.many}`;
};

/**
 * The index for one kind of hub (/camping/, /huts/, /freedom-camping/): every indexable hub of that
 * kind, grouped by island or DOC operations region. Noindexed hubs are not listed.
 */
export function HubIndex({ kind }: { kind: HubPageKind }) {
  const copy = kindCopy[kind];
  const groups = hubIndexGroups(kind);
  const asOf = kindAsOf(kind);
  const sample = hubsOfKind(kind)[0];
  const guide = sample ? hubGuide(sample) : undefined;
  const others = hubPageKinds.filter((other) => other !== kind && isHubIndexIndexable(other));
  return <>
    <Header />
    <main {...mainData({ kind: "hub", locale: "en", slug: kind, category: copy.label })}>
      <article className="article-page hub-page hub-index">
        <nav className="article-breadcrumb" aria-label="Breadcrumb"><Link href="/"><ArrowLeft />Home</Link><span>{copy.label}</span></nav>
        <header className="article-header">
          <p className="eyebrow">{copy.label}</p>
          <h1>{copy.indexH1}</h1>
          <p>{copy.indexIntro}</p>
          <div><span><CalendarDays />Data as of <time dateTime={asOf}>{formatDataDate(asOf)}</time></span></div>
        </header>
        <div className="article-layout hub-layout">
          <div className="article-body">
            {groups.map((group, index) => <section key={group.heading} className="sources hub-links">
              <span className="section-count">{String(index + 1).padStart(2, "0")}</span>
              <h2>{group.heading}</h2>
              <ul>{group.hubs.map((hub) => <li key={hub.id}><Link href={hub.path}><span>{hub.name}<small>{countLine(kind, hub.slug)}</small></span><ArrowRight /></Link></li>)}</ul>
            </section>)}
            {copy.booking && <section className="sources hub-links">
              <span className="section-count">{String(groups.length + 1).padStart(2, "0")}</span>
              <h2>Booking</h2>
              <p>Bookings for DOC campsites and huts that take them are made on the Department of Conservation&apos;s own booking site.</p>
              <ul><li><a href={copy.booking.url}>{copy.booking.label}<ArrowRight /></a></li></ul>
            </section>}
            {(guide || others.length > 0) && <section className="sources hub-links">
              <span className="section-count">{String(groups.length + (copy.booking ? 2 : 1)).padStart(2, "0")}</span>
              <h2>Rules and other region pages</h2>
              <ul>
                {guide && <li><Link href={guide.href}>{guide.title}<ArrowRight /></Link></li>}
                {others.map((other) => <li key={other}><Link href={hubIndexPath(other)}>{kindCopy[other].indexH1}<ArrowRight /></Link></li>)}
              </ul>
            </section>}
            <p className="hub-attribution">
              {docAttribution.source}, licensed under <a href={docAttribution.licenceUrl}>CC BY 4.0</a>. {docAttribution.changes} <Link href="/credits/#data-sources">Data sources</Link>.
            </p>
            <AppCta placement="hub" locale="en" eyebrow={hubCta.eyebrow} title="DOC campsites and huts across New Zealand, on one map." text={kind === "freedom-camping" ? hubCta.freedomText : hubCta.text} button={hubCta.button} />
          </div>
        </div>
      </article>
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubIndexSchema(kind)) }} />
  </>;
}
