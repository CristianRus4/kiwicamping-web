import outline from "./data/nz-outline.json";

/**
 * Static dot maps for the data hubs, drawn at build time as inline SVG.
 *
 * The coastline is the public-domain Natural Earth outline in lib/data/nz-outline.json (written by
 * scripts/build-nz-outline.mjs). Each map is cropped to the hub's own places, so only the coast in
 * view is emitted, simplified to the pixel size it is drawn at. A small locator shows where the crop
 * sits in New Zealand. No tiles, no script, nothing fetched: the page works as plain HTML.
 */

type Point = [number, number];
type Box = { x0: number; y0: number; x1: number; y1: number };

/** Equirectangular, scaled for 41° S so New Zealand keeps its shape. Units: degrees of latitude. */
const COS = Math.cos((-41 * Math.PI) / 180);
const project = (lat: number, lon: number): Point => [(lon - outline.bounds.minLon) * COS, outline.bounds.maxLat - lat];

type Layer = { rings: Point[][]; boxes: Box[] };
function layer(flatRings: number[][]): Layer {
  const rings = flatRings.map((flat) => {
    const ring: Point[] = [];
    for (let i = 0; i < flat.length; i += 2) ring.push(project(flat[i + 1], flat[i]));
    return ring;
  });
  const boxes = rings.map((ring) => ({
    x0: Math.min(...ring.map((p) => p[0])), y0: Math.min(...ring.map((p) => p[1])),
    x1: Math.max(...ring.map((p) => p[0])), y1: Math.max(...ring.map((p) => p[1])),
  }));
  return { rings, boxes };
}
const land = layer(outline.rings);
const lakes = layer(outline.lakes);
const country: Box = {
  x0: Math.min(...land.boxes.map((b) => b.x0)), y0: Math.min(...land.boxes.map((b) => b.y0)),
  x1: Math.max(...land.boxes.map((b) => b.x1)), y1: Math.max(...land.boxes.map((b) => b.y1)),
};

/** Sutherland-Hodgman against an axis-aligned box: keeps a closed ring closed. */
function clip(ring: Point[], box: Box): Point[] {
  const edges: [(p: Point) => boolean, (a: Point, b: Point) => Point][] = [
    [(p) => p[0] >= box.x0, (a, b) => [box.x0, a[1] + ((b[1] - a[1]) * (box.x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= box.x1, (a, b) => [box.x1, a[1] + ((b[1] - a[1]) * (box.x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= box.y0, (a, b) => [a[0] + ((b[0] - a[0]) * (box.y0 - a[1])) / (b[1] - a[1]), box.y0]],
    [(p) => p[1] <= box.y1, (a, b) => [a[0] + ((b[0] - a[0]) * (box.y1 - a[1])) / (b[1] - a[1]), box.y1]],
  ];
  let out = ring;
  for (const [inside, cross] of edges) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const current = input[i];
      const previous = input[(i + input.length - 1) % input.length];
      if (inside(current)) {
        if (!inside(previous)) out.push(cross(previous, current));
        out.push(current);
      } else if (inside(previous)) out.push(cross(previous, current));
    }
    if (!out.length) break;
  }
  return out;
}

/** Douglas-Peucker in output pixels. */
function simplify(points: Point[], tolerance: number): Point[] {
  if (points.length < 4) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop()!;
    const [ax, ay] = points[first];
    const [bx, by] = points[last];
    const length = Math.hypot(bx - ax, by - ay);
    let worst = 0;
    let index = -1;
    for (let i = first + 1; i < last; i++) {
      const [px, py] = points[i];
      const distance = length === 0 ? Math.hypot(px - ax, py - ay) : Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
      if (distance > worst) { worst = distance; index = i; }
    }
    if (worst > tolerance && index > 0) { keep[index] = 1; stack.push([first, index], [index, last]); }
  }
  return points.filter((_, i) => keep[i]);
}

const fixed = (value: number) => (Math.round(value * 10) / 10).toString();

/** The shapes of a layer inside `box`, scaled to `scale` pixels per unit, as SVG path data. */
function path({ rings, boxes }: Layer, box: Box, scale: number): string {
  // Clip a little outside the view so the cut edges never show.
  const margin = 6 / scale;
  const wide: Box = { x0: box.x0 - margin, y0: box.y0 - margin, x1: box.x1 + margin, y1: box.y1 + margin };
  const parts: string[] = [];
  rings.forEach((ring, index) => {
    const bounds = boxes[index];
    if (bounds.x1 < wide.x0 || bounds.x0 > wide.x1 || bounds.y1 < wide.y0 || bounds.y0 > wide.y1) return;
    // Islands smaller than a pixel or so add bytes and nothing visible.
    if ((bounds.x1 - bounds.x0) * scale < 1.5 && (bounds.y1 - bounds.y0) * scale < 1.5) return;
    const clipped = clip(ring, wide).map(([x, y]): Point => [(x - box.x0) * scale, (y - box.y0) * scale]);
    const simple = simplify([...clipped, clipped[0]], 0.6).slice(0, -1);
    if (simple.length < 3) return;
    parts.push(`M${simple.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join("L")}Z`);
  });
  return parts.join("");
}

export type HubMap = {
  width: number;
  height: number;
  land: string;
  lakes: string;
  dots: { x: number; y: number }[];
  locator: { width: number; height: number; land: string; frame: { x: number; y: number; width: number; height: number }; corner: "top-left" | "top-right" | "bottom-left" | "bottom-right" };
};

const WIDTH = 640;
/** The narrowest crop, in degrees of latitude, so a tight cluster still shows its coast. */
const MIN_SPAN = 0.9;
const LOCATOR_WIDTH = 92;

/** A cropped dot map of `points` ([lat, lon], 3 decimals) with a whole-country locator. */
export function hubMap(points: [number, number][]): HubMap {
  const projected = points.map(([lat, lon]) => project(lat, lon));
  let x0 = Math.min(...projected.map((p) => p[0]));
  let x1 = Math.max(...projected.map((p) => p[0]));
  let y0 = Math.min(...projected.map((p) => p[1]));
  let y1 = Math.max(...projected.map((p) => p[1]));
  // Pad, enforce a minimum span, then keep the frame between 4:5 portrait and 3:2 landscape.
  const pad = Math.max(x1 - x0, y1 - y0) * 0.12 + 0.08;
  x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
  const grow = (low: number, high: number, span: number): [number, number] => {
    const extra = Math.max(0, span - (high - low)) / 2;
    return [low - extra, high + extra];
  };
  [x0, x1] = grow(x0, x1, MIN_SPAN);
  [y0, y1] = grow(y0, y1, MIN_SPAN);
  if ((x1 - x0) / (y1 - y0) > 1.5) [y0, y1] = grow(y0, y1, (x1 - x0) / 1.5);
  if ((x1 - x0) / (y1 - y0) < 0.8) [x0, x1] = grow(x0, x1, (y1 - y0) * 0.8);
  const box: Box = { x0, y0, x1, y1 };
  const scale = WIDTH / (x1 - x0);
  const width = WIDTH;
  const height = Math.round((y1 - y0) * scale);

  const seen = new Set<string>();
  const dots = projected
    .map(([x, y]) => ({ x: Math.round((x - x0) * scale * 10) / 10, y: Math.round((y - y0) * scale * 10) / 10 }))
    .filter((dot) => {
      const key = `${Math.round(dot.x / 2)},${Math.round(dot.y / 2)}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  // The locator goes in whichever corner covers the fewest dots.
  const locatorScale = LOCATOR_WIDTH / (country.x1 - country.x0);
  const locatorHeight = Math.round((country.y1 - country.y0) * locatorScale);
  const corners = (["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((corner) => {
    const left = corner.endsWith("left");
    const top = corner.startsWith("top");
    const covered = dots.filter((dot) => (left ? dot.x < LOCATOR_WIDTH + 24 : dot.x > width - LOCATOR_WIDTH - 24) && (top ? dot.y < locatorHeight + 24 : dot.y > height - locatorHeight - 24)).length;
    return { corner, covered };
  });
  const corner = corners.reduce((best, next) => (next.covered < best.covered ? next : best)).corner;

  return {
    width,
    height,
    land: path(land, box, scale),
    lakes: path(lakes, box, scale),
    dots,
    locator: {
      width: LOCATOR_WIDTH,
      height: locatorHeight,
      land: path(land, country, locatorScale),
      frame: {
        x: Math.round((x0 - country.x0) * locatorScale * 10) / 10,
        y: Math.round((y0 - country.y0) * locatorScale * 10) / 10,
        width: Math.round((x1 - x0) * locatorScale * 10) / 10,
        height: Math.round((y1 - y0) * locatorScale * 10) / 10,
      },
      corner,
    },
  };
}

/** Attribution for the outline, shown under every map. */
export const outlineCredit = { label: "Coastline and lakes: Natural Earth (public domain)", url: "https://www.naturalearthdata.com/" };
