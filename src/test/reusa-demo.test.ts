import { describe, expect, it } from "vitest";
import { canViewReleaseCode, evaluateListingPrice, releaseCodeExpiresAt, releaseVaultFunds } from "@/lib/reusa-demo";

describe("Reusa AO risk signals", () => {
  it("flags an Angola-market price below 180,000 Kz", () => {
    expect(evaluateListingPrice(125000)).toBe("high");
  });
  it("does not flag the 350,000 Kz example iPhone", () => {
    expect(evaluateListingPrice(350000)).toBe("low");
  });
});

describe("Reusa AO vault release", () => {
  it("shows the release code to buyers only", () => {
    expect(canViewReleaseCode("buyer")).toBe(true);
    expect(canViewReleaseCode("seller")).toBe(false);
    expect(canViewReleaseCode("admin")).toBe(false);
  });
  it("expires a release code exactly 24 hours after confirmation", () => {
    expect(releaseCodeExpiresAt(0)).toBe(86_400_000);
  });
  it("releases funds only with the exact four-digit buyer code", () => {
    expect(releaseVaultFunds("7392", "7392", 0).status).toBe("released");
  });
  it("locks the vault on the third incorrect code", () => {
    expect(releaseVaultFunds("0000", "7392", 2)).toEqual({ status: "locked", attempts: 3 });
  });
  it("rejects values that do not contain four digits", () => {
    expect(releaseVaultFunds("739", "0739", 0).status).toBe("incorrect");
  });
});