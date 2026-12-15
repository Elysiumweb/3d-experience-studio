import { describe, expect, it } from "vitest";
import { PARTNER_TIERS } from "./sanctumContent";

describe("Original Elysium partner terms", () => {
  it.each([
    ["bronze", "196 € HT", "Sans engagement"],
    ["argent", "356 € HT", "3 mois minimum"],
    ["gold", "676 € HT", "6 mois minimum"],
  ])("preserves the original %s monthly price and commitment", (id, price, engagement) => {
    const tier = PARTNER_TIERS.find((entry) => entry.id === id);
    expect(tier?.price).toBe(price);
    expect(tier?.engagement).toBe(engagement);
  });
});
