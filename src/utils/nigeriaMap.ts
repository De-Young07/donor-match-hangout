import NigeriaSvgMap from '@svg-maps/nigeria';
import type { NigeriaStateId } from '../data/hangout.config';

export interface NormalizedStateZone {
  id: NigeriaStateId;
  name: string;
  path: string;
  bbox: {
    x: number;
    y: number;
    width: number;
    height: number;
    cx: number;
    cy: number;
  };
}

const CANONICAL_LABELS: Record<NigeriaStateId, string> = {
  abia: 'Abia',
  adamawa: 'Adamawa',
  'akwa-ibom': 'Akwa Ibom',
  anambra: 'Anambra',
  bauchi: 'Bauchi',
  bayelsa: 'Bayelsa',
  benue: 'Benue',
  borno: 'Borno',
  'cross-river': 'Cross River',
  delta: 'Delta',
  ebonyi: 'Ebonyi',
  edo: 'Edo',
  ekiti: 'Ekiti',
  enugu: 'Enugu',
  fct: 'FCT Abuja',
  gombe: 'Gombe',
  imo: 'Imo',
  jigawa: 'Jigawa',
  kaduna: 'Kaduna',
  kano: 'Kano',
  katsina: 'Katsina',
  kebbi: 'Kebbi',
  kogi: 'Kogi',
  kwara: 'Kwara',
  lagos: 'Lagos',
  nasarawa: 'Nasarawa',
  niger: 'Niger',
  ogun: 'Ogun',
  ondo: 'Ondo',
  osun: 'Osun',
  oyo: 'Oyo',
  plateau: 'Plateau',
  rivers: 'Rivers',
  sokoto: 'Sokoto',
  taraba: 'Taraba',
  yobe: 'Yobe',
  zamfara: 'Zamfara',
};

const UPSTREAM_ID_ALIASES: Record<string, NigeriaStateId> = {
  'federal-capital-territory': 'fct',
  fc: 'fct',
  fct: 'fct',
  abuja: 'fct',
  plataeu: 'plateau',
  plateau: 'plateau',
};

function normalizeUpstreamId(rawId: string, rawName: string): NigeriaStateId | null {
  const cleanId = rawId.trim().toLowerCase();
  if (cleanId in UPSTREAM_ID_ALIASES) {
    return UPSTREAM_ID_ALIASES[cleanId];
  }
  if (cleanId in CANONICAL_LABELS) {
    return cleanId as NigeriaStateId;
  }
  const slugFromName = rawName
    .trim()
    .toLowerCase()
    .replace(/\s+state$/, '')
    .replace(/[^a-z0-9]+/g, '-');
  if (slugFromName in UPSTREAM_ID_ALIASES) {
    return UPSTREAM_ID_ALIASES[slugFromName];
  }
  if (slugFromName in CANONICAL_LABELS) {
    return slugFromName as NigeriaStateId;
  }
  return null;
}

/**
 * Deterministic SVG path bounding-box parser supporting M/m, L/l, H/h, V/v, C/c, S/s, Q/q, T/t, Z/z
 * so centroids and 88x88 Canvas badge silhouettes work immediately without waiting for DOM mount.
 */
function computeSvgPathBBox(d: string) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || [];
  let i = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const record = (x: number, y: number) => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };

  const nextNum = () => parseFloat(tokens[i++]);
  const hasNum = () => i < tokens.length && !/^[a-zA-Z]$/.test(tokens[i]);

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++];
    }
    switch (cmd) {
      case 'M':
        cx = nextNum();
        cy = nextNum();
        startX = cx;
        startY = cy;
        record(cx, cy);
        cmd = 'L';
        break;
      case 'm':
        cx += nextNum();
        cy += nextNum();
        startX = cx;
        startY = cy;
        record(cx, cy);
        cmd = 'l';
        break;
      case 'L':
        while (hasNum()) {
          cx = nextNum();
          cy = nextNum();
          record(cx, cy);
        }
        break;
      case 'l':
        while (hasNum()) {
          cx += nextNum();
          cy += nextNum();
          record(cx, cy);
        }
        break;
      case 'H':
        while (hasNum()) {
          cx = nextNum();
          record(cx, cy);
        }
        break;
      case 'h':
        while (hasNum()) {
          cx += nextNum();
          record(cx, cy);
        }
        break;
      case 'V':
        while (hasNum()) {
          cy = nextNum();
          record(cx, cy);
        }
        break;
      case 'v':
        while (hasNum()) {
          cy += nextNum();
          record(cx, cy);
        }
        break;
      case 'C':
        while (hasNum()) {
          record(nextNum(), nextNum());
          record(nextNum(), nextNum());
          cx = nextNum();
          cy = nextNum();
          record(cx, cy);
        }
        break;
      case 'c':
        while (hasNum()) {
          record(cx + nextNum(), cy + nextNum());
          record(cx + nextNum(), cy + nextNum());
          cx += nextNum();
          cy += nextNum();
          record(cx, cy);
        }
        break;
      case 'S':
      case 'Q':
        while (hasNum()) {
          record(nextNum(), nextNum());
          cx = nextNum();
          cy = nextNum();
          record(cx, cy);
        }
        break;
      case 's':
      case 'q':
        while (hasNum()) {
          record(cx + nextNum(), cy + nextNum());
          cx += nextNum();
          cy += nextNum();
          record(cx, cy);
        }
        break;
      case 'T':
        while (hasNum()) {
          cx = nextNum();
          cy = nextNum();
          record(cx, cy);
        }
        break;
      case 't':
        while (hasNum()) {
          cx += nextNum();
          cy += nextNum();
          record(cx, cy);
        }
        break;
      case 'Z':
      case 'z':
        cx = startX;
        cy = startY;
        break;
      default:
        if (hasNum()) nextNum();
        break;
    }
  }

  if (!Number.isFinite(minX)) {
    return { x: 0, y: 0, width: 100, height: 100, cx: 50, cy: 50 };
  }
  const width = Math.max(1, maxX - minX);
  const height = Math.max(1, maxY - minY);
  return {
    x: minX,
    y: minY,
    width,
    height,
    cx: minX + width / 2,
    cy: minY + height / 2,
  };
}

export const NIGERIA_VIEWBOX: string = NigeriaSvgMap.viewBox || '0 0 744 600';

export const NIGERIA_ZONES: NormalizedStateZone[] = NigeriaSvgMap.locations
  .map((loc) => {
    const id = normalizeUpstreamId(loc.id, loc.name);
    if (!id) return null;
    return {
      id,
      name: CANONICAL_LABELS[id],
      path: loc.path,
      bbox: computeSvgPathBBox(loc.path),
    };
  })
  .filter((z): z is NormalizedStateZone => z !== null);

export const NIGERIA_ZONE_MAP: Record<NigeriaStateId, NormalizedStateZone> = NIGERIA_ZONES.reduce(
  (acc, zone) => {
    acc[zone.id] = zone;
    return acc;
  },
  {} as Record<NigeriaStateId, NormalizedStateZone>
);

export const SORTED_STATE_OPTIONS: Array<{ id: NigeriaStateId; name: string }> = (
  Object.keys(CANONICAL_LABELS) as NigeriaStateId[]
)
  .map((id) => ({ id, name: CANONICAL_LABELS[id] }))
  .sort((a, b) => a.name.localeCompare(b.name));

export function getStateDisplayName(id: NigeriaStateId): string {
  return CANONICAL_LABELS[id] || id;
}
