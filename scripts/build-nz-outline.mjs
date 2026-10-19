/**
 * Writes lib/data/nz-outline.json, the coastline the hub dot maps are drawn over.
 *
 * Source: Natural Earth 1:10m Admin 0 countries and 1:10m lakes (public domain,
 * naturalearthdata.com). Download both once, outside the repository, and pass the paths:
 *
 *   base=https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson
 *   curl -sSLo /tmp/ne/ne_10m_admin_0_countries.geojson $base/ne_10m_admin_0_countries.geojson
 *   curl -sSLo /tmp/ne/ne_10m_lakes.geojson $base/ne_10m_lakes.geojson
 *   node scripts/build-nz-outline.mjs /tmp/ne/ne_10m_admin_0_countries.geojson /tmp/ne/ne_10m_lakes.geojson
 *
 * Only the North, South and Stewart Island groups are kept (the Chathams, Kermadecs and the
 * subantarctic islands have no hub data and would stretch every map), plus the large lakes, so
 * inland hubs such as Wakatipu or Taupō read as places. Rings are simplified with
 * Douglas-Peucker and rounded to 3 decimals, so the committed file stays small. Deterministic:
 * the same input always writes the same file.
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const [countriesPath, lakesPath] = process.argv.slice(2);
if (!countriesPath || !lakesPath) throw new Error("Pass the paths to ne_10m_admin_0_countries.geojson and ne_10m_lakes.geojson");

const [countriesRaw, lakesRaw] = await Promise.all([readFile(countriesPath), readFile(lakesPath)]);
const nz = JSON.parse(countriesRaw.toString("utf8")).features.find((feature) => feature.properties.ADM0_A3 === "NZL");
if (!nz) throw new Error("No NZL feature in the countries file");
const lakeFeatures = JSON.parse(lakesRaw.toString("utf8")).features;

const BOUNDS = { minLon: 166, maxLon: 179, minLat: -48, maxLat: -34 };
/** Ground tolerance for simplification, in degrees of latitude (about 200 m). */
const TOLERANCE = 0.002;
const COS = Math.cos((-41 * Math.PI) / 180);

const inside = (ring) => ring.every(([lon, lat]) => lon >= BOUNDS.minLon && lon <= BOUNDS.maxLon && lat >= BOUNDS.minLat && lat <= BOUNDS.maxLat);

function simplify(points, tolerance) {
  if (points.length < 4) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    const [ax, ay] = [points[first][0] * COS, points[first][1]];
    const [bx, by] = [points[last][0] * COS, points[last][1]];
    const length = Math.hypot(bx - ax, by - ay);
    let worst = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = [points[i][0] * COS, points[i][1]];
      const distance = length === 0 ? Math.hypot(px - ax, py - ay) : Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
      if (distance > worst) { worst = distance; index = i; }
    }
    if (worst > tolerance && index > 0) { keep[index] = 1; stack.push([first, index], [index, last]); }
  }
  return points.filter((_, i) => keep[i]);
}

const round = (value) => Math.round(value * 1000) / 1000;
const prepare = (outerRings) => outerRings
  .filter(inside)
  .map((ring) => simplify(ring, TOLERANCE).map(([lon, lat]) => [round(lon), round(lat)]))
  .filter((ring) => ring.length >= 4)
  // Largest first, so the North and South Islands lead the file.
  .sort((a, b) => b.length - a.length || a[0][0] - b[0][0] || a[0][1] - b[0][1]);
const polygons = (geometry) => geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;

const rings = prepare(nz.geometry.coordinates.map((polygon) => polygon[0]));
const lakes = prepare(lakeFeatures.flatMap((feature) => polygons(feature.geometry).map((polygon) => polygon[0])));

const outline = {
  source: "Natural Earth 1:10m Admin 0 countries (New Zealand) and 1:10m lakes",
  sourceUrl: "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/",
  lakesUrl: "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-lakes/",
  licence: "Public domain",
  licenceUrl: "https://www.naturalearthdata.com/about/terms-of-use/",
  sourceSha256: createHash("sha256").update(countriesRaw).digest("hex"),
  lakesSha256: createHash("sha256").update(lakesRaw).digest("hex"),
  bounds: BOUNDS,
  tolerance: TOLERANCE,
  // Each ring is a flat [lon, lat, lon, lat, ...] list, closed (first point repeated last).
  rings: rings.map((ring) => ring.flat()),
  lakes: lakes.map((ring) => ring.flat()),
};
const target = resolve(root, "lib/data/nz-outline.json");
await writeFile(target, `${JSON.stringify(outline)}\n`);
const count = (list) => list.reduce((sum, ring) => sum + ring.length, 0);
console.log(`Wrote ${target}: ${rings.length} land rings (${count(rings)} points), ${lakes.length} lakes (${count(lakes)} points).`);
