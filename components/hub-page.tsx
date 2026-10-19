import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AppCta } from "@/components/app-cta";
import { HubMap } from "@/components/hub-map";
import { mainData } from "@/lib/analytics";
import { proseFor, type Hub, type HubPlace } from "@/lib/hubs";
import { DOC_FREEDOM, councilLinks, docAttribution, factValue, formatDataDate, hubCta, hubGuide, hubIndexPath, hubSchema, kindCopy, relatedHub, type HubPageKind } from "@/lib/hub-pages";

/** One line of detail per listed place, in the order a traveller reads them. */
function placeDetails(hub: Hub, place: HubPlace): string[] {
  if (hub.kind === "freedom-camping") {
    return [
      place.conditions?.length ? place.conditions.join(". ") : null,
      place.areaHa !== undefined ? (place.areaHa > 0 ? `${place.areaHa} ha` : "Under 0.1 ha") : null,
      place.noticeNumber ? `DOC notice ${place.noticeNumber}${place.dateRuled ? `, ${formatDataDate(place.dateRuled)}` : ""}` : null,
    ].filter((line): line is string => !!line);
  }
  return [
    place.bunks ? `${place.bunks} bunks` : null,
    place.fee ?? null,
    place.access?.length ? `Access: ${place.access.join(", ")}` : null,
  ].filter((line): line is string => !!line);
}

const placeMeta = (hub: Hub, place: HubPlace) => hub.kind === "freedom-camping"
  ? `Camping ${place.type.toLowerCase()}`
  : [place.type, place.locality].filter(Boolean).join(" · ");

/**
 * A data hub: one DOC region's campsites or huts, or one DOC district's freedom-camping notices.
 * Facts, a dot map, the prose written from that data, up to 25 named places with their official
 * pages, the matching guide, and the data's date and attribution.
 */
export function HubPage({ hub }: { hub: Hub }) {
  const kind = hub.kind as HubPageKind;
  const copy = kindCopy[kind];
  const prose = proseFor(hub);
  const guide = hubGuide(hub);
  const related = relatedHub(hub);
  const councils = kind === "freedom-camping" ? councilLinks(hub) : [];
  const where = hub.island ?? hub.operationsRegion;
  const asOf = formatDataDate(hub.asOf);
  const freedom = kind === "freedom-camping";
  let count = 0;
  const section = () => String(++count).padStart(2, "0");

  return <>
    <Header />
    <main {...mainData({ kind: "hub", locale: "en", slug: hub.id, category: copy.label })}>
      <article className="article-page hub-page">
        <nav className="article-breadcrumb" aria-label="Breadcrumb"><Link href={hubIndexPath(kind)}><ArrowLeft />{copy.label}</Link><span>{hub.name}</span></nav>
        <header className="article-header">
          <p className="eyebrow">{copy.label}{where ? ` · ${where}` : ""}</p>
          <h1>{copy.h1(hub)}</h1>
          <p>{copy.description(hub)}</p>
          <div>
            <span><MapPin />{hub.placeCount} {hub.placeCount === 1 ? copy.one : copy.many}</span>
            <span><CalendarDays />Data as of <time dateTime={hub.asOf}>{asOf}</time></span>
          </div>
        </header>
        <div className="article-layout hub-layout">
          <div className="article-body">
            {freedom && <aside className="hub-scope" aria-label="What these notices cover">
              <strong>DOC notices, not council bylaws</strong>
              <p>These are the Department of Conservation&apos;s freedom camping notices for conservation land in the {hub.name} district. Council land, including many roadside and town spots, follows the council&apos;s own freedom camping rules, usually set in a bylaw{councils.length ? ":" : "."}</p>
              {councils.length > 0 && <ul>{councils.map((council) => <li key={council.url}><a href={council.url}>{council.label}<ArrowRight /></a></li>)}</ul>}
            </aside>}
            <section className="hub-overview">
              <span className="section-count">{section()}</span>
              <h2>{hub.name} at a glance</h2>
              <HubMap points={hub.points} label={`Map of the ${hub.placeCount} ${copy.many} in ${hub.name}`} caption={`Each dot is one of the ${hub.placeCount} ${copy.many}, placed to within about 100 m.`} />
              <div className="price-table-wrap hub-facts">
                <table className="price-table">
                  <tbody>{hub.facts.map((item) => <tr key={item.key}><th scope="row">{item.label}</th><td>{factValue(item)}</td></tr>)}</tbody>
                </table>
              </div>
            </section>
            {prose && <section className="hub-prose">
              <span className="section-count">{section()}</span>
              <h2>{prose.heading ?? `About ${hub.name}`}</h2>
              {prose.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </section>}
            <section className="hub-places" id="places">
              <span className="section-count">{section()}</span>
              <h2>{copy.placesHeading(hub, hub.places.length)}</h2>
              {freedom && <p>Each notice covers one area of conservation land. Check the notice and the signs at the site before you stop: <a href={DOC_FREEDOM.url}>DOC freedom camping rules</a>.</p>}
              <ol>
                {hub.places.map((place) => <li key={place.id} className={place.open ? undefined : "is-closed"}>
                  <div className="hub-place-head">
                    {place.url ? <a href={place.url}>{place.name}<ArrowRight /></a> : <strong>{place.name}</strong>}
                    <span>{placeMeta(hub, place)}{place.open ? "" : " · Closed in the DOC data"}</span>
                  </div>
                  {placeDetails(hub, place).map((line) => <p key={line}>{line}</p>)}
                  {place.facilities && place.facilities.length > 0 && <div className="place-chips">{place.facilities.map((facility) => <span key={facility}>{facility}</span>)}</div>}
                </li>)}
              </ol>
            </section>
            <section className="sources hub-links">
              <span className="section-count">{section()}</span>
              <h2>Official pages and guides</h2>
              <ul>
                {copy.booking && <li><a href={copy.booking.url}>{copy.booking.label}<ArrowRight /></a></li>}
                {hub.officialLinks.filter((link) => link.url !== copy.booking?.url).map((link) => <li key={link.url}><a href={link.url}>{link.label}<ArrowRight /></a></li>)}
                {(prose?.sources ?? []).filter((source) => !councils.includes(source)).map((source) => <li key={source.url}><a href={source.url}>{source.label}<ArrowRight /></a></li>)}
                {guide && <li><Link href={guide.href}>{guide.title}<ArrowRight /></Link></li>}
                {related && <li><Link href={related.path}>{kindCopy[related.kind as HubPageKind].h1(related)}<ArrowRight /></Link></li>}
              </ul>
            </section>
            <p className="hub-attribution">
              Data as of {asOf}. {docAttribution.source}, licensed under <a href={docAttribution.licenceUrl}>CC BY 4.0</a>. {docAttribution.changes} Conditions change: check DOC and the signs on site before you go. <Link href="/credits/#data-sources">Data sources</Link>.
            </p>
            <AppCta placement="hub" locale="en" eyebrow={hubCta.eyebrow} title={copy.ctaTitle(hub)} text={freedom ? hubCta.freedomText : hubCta.text} button={hubCta.button} />
          </div>
        </div>
      </article>
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema(hub)) }} />
  </>;
}
