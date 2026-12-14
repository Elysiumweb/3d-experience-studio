import { describe, expect, it } from "vitest";
import { EMBLEM_PATH, EMBLEM_SIZE } from "./emblemPath";
import {
  MAX_FLIGHT_INDEX,
  SANCTUM_STATIONS,
  sampleFlight,
  stationIndexForRoute,
} from "./sanctumFlight";

describe("Elysium 100% 3D Sanctum flight", () => {
  it("keeps the exact official Elysium 3D logo geometry and 7 shards untouched", () => {
    expect(EMBLEM_SIZE).toEqual({ width: 8080, height: 7980 });
    expect(EMBLEM_PATH.split("M").filter(Boolean)).toHaveLength(7);
  });

  it("starts assembled at Station 01 (Sanctuaire) and reassembles at the final altar", () => {
    const start = sampleFlight(0, false);
    const end = sampleFlight(MAX_FLIGHT_INDEX, false);
    expect(start.activeStation.id).toBe("sanctuaire");
    expect(start.logoExplode).toBe(0);
    expect(end.activeStation.id).toBe("recrutement");
    expect(end.logoExplode).toBe(0);
  });

  it("flies physically deep along -Z through all public chambers", () => {
    const start = sampleFlight(0, false);
    const mid = sampleFlight(3, false);
    const end = sampleFlight(MAX_FLIGHT_INDEX, false);
    expect(mid.camera.z).toBeLessThan(start.camera.z - 50);
    expect(end.camera.z).toBeLessThan(mid.camera.z - 50);
    expect(SANCTUM_STATIONS).toHaveLength(19);
  });

  it("maps public routes to their matching 3D chambers", () => {
    expect(stationIndexForRoute("/")).toBe(0);
    for (const route of ["/actus", "/medias", "/staff", "/adversaires", "/competitions", "/statistiques", "/calendrier", "/partenaires", "/presse", "/a-propos", "/support", "/soutenir", "/equipe", "/resultats", "/boutique"]) {
      expect(SANCTUM_STATIONS[stationIndexForRoute(route)]?.route).toBe(route);
    }
    expect(stationIndexForRoute("/recrutement")).toBe(MAX_FLIGHT_INDEX);
  });
});