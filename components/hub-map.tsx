import { hubMap, outlineCredit } from "@/lib/hub-map";

/** A static dot map: the hub's places over the coastline, with a locator for the whole country. */
export function HubMap({ points, label, caption }: { points: [number, number][]; label: string; caption: string }) {
  const map = hubMap(points);
  const { locator } = map;
  return <figure className="hub-map">
    <div className={`hub-map-frame hub-map-locator-${locator.corner}`}>
      <svg viewBox={`0 0 ${map.width} ${map.height}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
        <rect className="hub-map-sea" width={map.width} height={map.height} />
        <path className="hub-map-land" d={map.land} />
        {map.lakes && <path className="hub-map-lake" d={map.lakes} />}
        <g className="hub-map-dots">{map.dots.map((dot) => <circle key={`${dot.x},${dot.y}`} cx={dot.x} cy={dot.y} r={4.5} />)}</g>
      </svg>
      <svg className="hub-map-locator" viewBox={`0 0 ${locator.width} ${locator.height}`} aria-hidden="true">
        <path className="hub-map-land" d={locator.land} />
        <rect className="hub-map-frame-box" x={locator.frame.x} y={locator.frame.y} width={locator.frame.width} height={locator.frame.height} />
      </svg>
    </div>
    <figcaption>{caption} <a href={outlineCredit.url}>{outlineCredit.label}</a>.</figcaption>
  </figure>;
}
