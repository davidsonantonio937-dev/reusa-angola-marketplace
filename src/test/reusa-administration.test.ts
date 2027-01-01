import { describe, it, expect } from "vitest";
import {
  accountActionAllowed,
  measureError,
  verificationDataError,
  smsCheck,
} from "@/lib/reusa-administration";
const control = {
  status: "active",
  reason: "",
  suspended_until: null,
  chat_limited: false,
  buying_limited: false,
  selling_limited: false,
};
describe("Administrative measures", () => {
  it("never allows a self-measure", () =>
    expect(measureError("a", "a", "Valid reason", "warn")).toBe("self"));
  it("requires written reason", () => expect(measureError("a", "b", "", "ban")).toBe("reason"));
  it("requires independent second approval", () => {
    expect(measureError("a", "b", "Valid reason", "ban", "a")).toBe("independent");
    expect(measureError("c", "b", "Valid reason", "ban", "a")).toBeNull();
  });
  it("blocks all new actions for banned accounts", () =>
    expect(accountActionAllowed({ ...control, status: "banned" }, "sell", 0)).toBe(false));
  it("blocks suspended accounts until deadline", () => {
    expect(
      accountActionAllowed(
        { ...control, status: "suspended", suspended_until: "2030-01-01" },
        "buy",
        Date.parse("2026-01-01"),
      ),
    ).toBe(false);
    expect(
      accountActionAllowed(
        { ...control, status: "suspended", suspended_until: "2020-01-01" },
        "buy",
        Date.parse("2026-01-01"),
      ),
    ).toBe(true);
  });
  it("limits only the chosen capability", () => {
    expect(accountActionAllowed({ ...control, chat_limited: true }, "chat", 0)).toBe(false);
    expect(accountActionAllowed({ ...control, chat_limited: true }, "sell", 0)).toBe(true);
  });
});
const valid = {
  consent: true,
  phone: "923000456",
  name: "Ana Manuel",
  number: "FICTICIO-001",
  birth: "1990-01-01",
  expiry: "2030-01-01",
  front: true,
  back: true,
  selfie: true,
};
describe("Verification", () => {
  it("requires consent", () =>
    expect(verificationDataError({ ...valid, consent: false }, new Date("2026-01-01"))).toBe(
      "consent",
    ));
  it("requires age eighteen", () =>
    expect(verificationDataError({ ...valid, birth: "2015-01-01" }, new Date("2026-01-01"))).toBe(
      "age",
    ));
  it("refuses expired document", () =>
    expect(verificationDataError({ ...valid, expiry: "2020-01-01" }, new Date("2026-01-01"))).toBe(
      "expiry",
    ));
  it("requires all three images", () =>
    expect(verificationDataError({ ...valid, back: false }, new Date("2026-01-01"))).toBe("files"));
  it("accepts complete fictional submission", () =>
    expect(verificationDataError(valid, new Date("2026-01-01"))).toBeNull());
  it("SMS expires after five minutes", () =>
    expect(smsCheck("123456", "123456", 0, 0, 300000)).toBe("expired"));
  it("SMS locks after three attempts", () =>
    expect(smsCheck("123456", "123456", 0, 3, 10)).toBe("locked"));
  it("SMS checks exactly six digits", () => {
    expect(smsCheck("123456", "123456", 0, 0, 10)).toBe("confirmed");
    expect(smsCheck("123", "123456", 0, 0, 10)).toBe("incorrect");
  });
});
