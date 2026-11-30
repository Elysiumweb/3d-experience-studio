import { describe, expect, it } from "vitest";
import { EMBLEM_PATH, EMBLEM_SIZE } from "./emblemPath";
import { HOME_CHAPTERS, sceneTargetFor } from "./sceneTargets";

describe("Elysium 3D emblem & scene choreography", () => {
  it("keeps the exact official Elysium emblem geometry dimensions and 7 subpaths intact", () => {
    expect(EMBLEM_SIZE).toEqual({ width: 8080, height: 7980 });
    const subpaths = EMBLEM_PATH.split("M").filter(Boolean);
    expect(subpaths).toHaveLength(7);
  });

  it("starts assembled at the Hero chapter on desktop home", () => {
    const { pose, chapterLabel } = sceneTargetFor("/", false, 0);
    expect(pose.explode).toBe(0);
    expect(chapterLabel).toBe(HOME_CHAPTERS[0]?.label);
  });

  it("interpolates into exploded shards as the visitor scrolls through the manifesto", () => {
    const { pose } = sceneTargetFor("/", false, 0.2);
    expect(pose.explode).toBeGreaterThan(0.5);
  });

  it("gives recruitment an exploded heroic pose on route change", () => {
    const { pose } = sceneTargetFor("/recrutement", false, 0);
    expect(pose.explode).toBeGreaterThan(1);
  });
});