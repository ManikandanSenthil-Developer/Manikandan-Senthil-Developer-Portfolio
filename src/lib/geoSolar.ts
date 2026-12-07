export interface SolarPosition {
  azimuthDeg: number;
  elevationDeg: number;
  compass: string;
}

export interface SubsolarPoint {
  latitude: number;
  longitude: number;
}

const COMPASS_POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

export function degreesToCompass(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  return COMPASS_POINTS[idx];
}

export function formatLatitude(lat: number): string {
  const hemi = lat >= 0 ? "N" : "S";
  return `${Math.abs(lat).toFixed(2)}° ${hemi}`;
}

export function formatLongitude(lon: number): string {
  const hemi = lon >= 0 ? "E" : "W";
  return `${Math.abs(lon).toFixed(2)}° ${hemi}`;
}

/**
 * Computes the Earth's real-time subsolar coordinate (latitude = solar declination,
 * longitude = solar noon meridian) for the given UTC instant.
 */
export function computeSubsolarPoint(date: Date = new Date()): SubsolarPoint {
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - startOfYear) / 86_400_000);
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  let subsolarLon = 180 - (utcHours * 60 + eqTime) / 4;
  subsolarLon = ((((subsolarLon + 180) % 360) + 360) % 360) - 180;

  return {
    latitude: Math.round(decl * DEG * 100) / 100,
    longitude: Math.round(subsolarLon * 100) / 100,
  };
}

/**
 * Computes approximate solar azimuth (clockwise from North, 0..360)
 * and solar elevation angle (degrees) for a reference site coordinate and UTC instant.
 */
export function computeSolarPosition(
  latDeg: number,
  lonDeg: number,
  date: Date = new Date()
): SolarPosition {
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - startOfYear) / 86_400_000);
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;

  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const trueSolarTimeMin = (((utcHours * 60 + eqTime + 4 * lonDeg) % 1440) + 1440) % 1440;
  const hourAngleDeg = trueSolarTimeMin / 4 - 180;
  const ha = hourAngleDeg * RAD;
  const lat = latDeg * RAD;

  const cosZenith = Math.min(
    1,
    Math.max(-1, Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha))
  );
  const zenith = Math.acos(cosZenith);
  const elevationDeg = 90 - zenith * DEG;

  const sinAz = -Math.cos(decl) * Math.sin(ha);
  const cosAz =
    Math.cos(zenith) * Math.sin(lat) !== 0 || Math.sin(decl) !== 0
      ? (Math.sin(decl) - Math.sin(lat) * Math.cos(zenith)) /
        (Math.cos(lat) * Math.sin(zenith) || 1e-6)
      : 0;

  let azimuthDeg = Math.atan2(sinAz, cosAz) * DEG;
  azimuthDeg = ((azimuthDeg % 360) + 360) % 360;

  return {
    azimuthDeg: Math.round(azimuthDeg * 10) / 10,
    elevationDeg: Math.round(elevationDeg * 10) / 10,
    compass: degreesToCompass(azimuthDeg),
  };
}

export interface ProjectedPoint {
  x: number;
  y: number;
  visible: boolean;
  cosC: number;
}

/**
 * Orthographic 3D-to-2D projection of a geographic point (lat, lon) onto an SVG circle.
 */
export function projectOrthographic(
  latDeg: number,
  lonDeg: number,
  centerLatDeg: number,
  centerLonDeg: number,
  cx: number,
  cy: number,
  radius: number
): ProjectedPoint {
  const phi = latDeg * RAD;
  const lam = lonDeg * RAD;
  const phi0 = centerLatDeg * RAD;
  const lam0 = centerLonDeg * RAD;
  const dLam = lam - lam0;

  const cosC = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLam);
  const x = cx + radius * Math.cos(phi) * Math.sin(dLam);
  const y =
    cy - radius * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLam));

  return { x, y, visible: cosC >= 0, cosC };
}

/**
 * Builds an SVG path string for a polyline of [lon, lat] vertices clipped to the visible hemisphere.
 */
export function buildOrthographicPath(
  coords: readonly [number, number][],
  centerLatDeg: number,
  centerLonDeg: number,
  cx: number,
  cy: number,
  radius: number
): string {
  const segments: string[] = [];
  let penDown = false;

  for (let i = 0; i < coords.length; i++) {
    const [lon, lat] = coords[i];
    const p = projectOrthographic(lat, lon, centerLatDeg, centerLonDeg, cx, cy, radius);

    if (p.visible) {
      if (!penDown && i > 0) {
        const [prevLon, prevLat] = coords[i - 1];
        const prev = projectOrthographic(prevLat, prevLon, centerLatDeg, centerLonDeg, cx, cy, radius);
        if (!prev.visible) {
          const t = prev.cosC / (prev.cosC - p.cosC || 1e-6);
          const hx = prev.x + t * (p.x - prev.x);
          const hy = prev.y + t * (p.y - prev.y);
          segments.push(`M ${hx.toFixed(1)} ${hy.toFixed(1)}`);
          penDown = true;
        }
      }
      segments.push(`${penDown ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
      penDown = true;
    } else if (penDown && i > 0) {
      const [prevLon, prevLat] = coords[i - 1];
      const prev = projectOrthographic(prevLat, prevLon, centerLatDeg, centerLonDeg, cx, cy, radius);
      const t = prev.cosC / (prev.cosC - p.cosC || 1e-6);
      const hx = prev.x + t * (p.x - prev.x);
      const hy = prev.y + t * (p.y - prev.y);
      segments.push(`L ${hx.toFixed(1)} ${hy.toFixed(1)}`);
      penDown = false;
    } else {
      penDown = false;
    }
  }

  return segments.join(" ");
}

/** Simplified continental outlines [lon, lat] for brutalist architectural Earth rendering */
export const CONTINENT_OUTLINES: readonly (readonly [number, number][])[] = [
  // North America
  [
    [-168, 66], [-152, 71], [-128, 70], [-95, 72], [-78, 63], [-60, 52],
    [-67, 45], [-75, 36], [-81, 25], [-88, 21], [-97, 26], [-95, 19],
    [-84, 10], [-78, 8], [-88, 14], [-105, 20], [-115, 32], [-124, 42],
    [-135, 58], [-155, 58], [-168, 66],
  ],
  // Greenland
  [
    [-55, 60], [-42, 60], [-22, 72], [-20, 82], [-50, 82], [-68, 76], [-55, 60],
  ],
  // South America
  [
    [-78, 9], [-71, 12], [-52, 5], [-35, -6], [-39, -18], [-48, -28],
    [-58, -38], [-67, -54], [-74, -52], [-73, -36], [-71, -18], [-81, -5], [-78, 9],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 44], [-5, 49], [2, 51], [8, 55], [5, 61],
    [18, 69], [30, 70], [42, 66], [40, 46], [28, 41], [23, 37], [15, 38],
    [8, 44], [0, 39], [-9, 37],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31],
    [43, 12], [51, 12], [41, -2], [40, -15], [33, -26], [20, -35],
    [14, -22], [12, -6], [9, 4], [-8, 5], [-17, 15],
  ],
  // Asia + Indian Subcontinent
  [
    [35, 36], [42, 42], [53, 40], [60, 56], [70, 68], [105, 76],
    [140, 72], [172, 66], [160, 55], [140, 50], [130, 42], [122, 38],
    [120, 24], [109, 20], [104, 2], [98, 16], [89, 22], [80, 13],
    [77, 8], [72, 20], [67, 25], [56, 26], [48, 30], [35, 30], [35, 36],
  ],
  // Japan Archipelago
  [
    [130, 31], [136, 34], [141, 38], [145, 44], [140, 42], [134, 35], [130, 31],
  ],
  // Australia
  [
    [114, -22], [122, -16], [132, -12], [142, -11], [153, -26], [150, -37],
    [138, -36], [126, -33], [115, -34], [114, -22],
  ],
];
