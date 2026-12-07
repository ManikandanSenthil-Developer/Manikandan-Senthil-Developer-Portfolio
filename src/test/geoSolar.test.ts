import { describe, it, expect } from "vitest";
import {
  buildOrthographicPath,
  computeSolarPosition,
  computeSubsolarPoint,
  CONTINENT_OUTLINES,
  degreesToCompass,
  formatLatitude,
  formatLongitude,
  projectOrthographic,
} from "@/lib/geoSolar";

describe("Earth Projection & Real-Time Solar Utilities", () => {
  it("formats latitudes and longitudes with hemisphere markers", () => {
    expect(formatLatitude(13.0827)).toBe("13.08° N");
    expect(formatLatitude(-33.8688)).toBe("33.87° S");
    expect(formatLongitude(80.2707)).toBe("80.27° E");
    expect(formatLongitude(-122.4194)).toBe("122.42° W");
  });

  it("maps azimuth angles to 8-point compass directions", () => {
    expect(degreesToCompass(0)).toBe("N");
    expect(degreesToCompass(135)).toBe("SE");
    expect(degreesToCompass(270)).toBe("W");
    expect(degreesToCompass(359)).toBe("N");
  });

  it("computes valid solar azimuth and positive daytime elevation for Chennai midday UTC", () => {
    const date = new Date(Date.UTC(2026, 5, 21, 6, 30, 0));
    const solar = computeSolarPosition(13.0827, 80.2707, date);
    expect(solar.azimuthDeg).toBeGreaterThanOrEqual(0);
    expect(solar.azimuthDeg).toBeLessThan(360);
    expect(solar.elevationDeg).toBeGreaterThan(50);
  });

  it("computes real-time subsolar coordinate within valid Earth bounds", () => {
    const date = new Date(Date.UTC(2026, 5, 21, 12, 0, 0));
    const subsolar = computeSubsolarPoint(date);
    expect(subsolar.latitude).toBeGreaterThan(20);
    expect(subsolar.latitude).toBeLessThan(24);
    expect(subsolar.longitude).toBeGreaterThanOrEqual(-180);
    expect(subsolar.longitude).toBeLessThanOrEqual(180);
  });

  it("projects front-hemisphere points visibly and hides back-hemisphere points", () => {
    const front = projectOrthographic(13.08, 80.27, 16, 80.27, 160, 114, 82);
    const back = projectOrthographic(13.08, -100, 16, 80.27, 160, 114, 82);
    expect(front.visible).toBe(true);
    expect(back.visible).toBe(false);
  });

  it("builds valid SVG path commands for continental outlines", () => {
    const asiaPath = buildOrthographicPath(CONTINENT_OUTLINES[5], 16, 80.27, 160, 114, 82);
    expect(asiaPath.startsWith("M ")).toBe(true);
    expect(asiaPath.length).toBeGreaterThan(20);
  });
});
