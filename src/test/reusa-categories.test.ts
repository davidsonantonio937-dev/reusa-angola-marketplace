import { describe, expect, it } from "vitest";
import { CATEGORIES, SEED_LISTINGS } from "@/lib/reusa-demo";
describe("categorias", () => {
  for (const c of CATEGORIES) it(`${c.name} tem anúncios`, () => {
    expect(SEED_LISTINGS.filter((l) => l.category === c.name).length).toBeGreaterThan(0);
  });
});
