import { describe, expect, it } from "vitest";
import { canOpenPanel, receiptMatchesTotal, vaultBreakdown } from "@/lib/reusa-demo";
describe("permissões por perfil", () => {
  it("comprador não pode publicar anúncios", () => expect(canOpenPanel("buyer", "publish")).toBe(false));
  it("vendedor pode publicar anúncios", () => expect(canOpenPanel("seller", "publish")).toBe(true));
  it("visitante não pode usar o chat", () => expect(canOpenPanel("guest", "chat")).toBe(false));
  it("só administradores abrem o painel admin", () => { expect(canOpenPanel("seller", "admin")).toBe(false); expect(canOpenPanel("admin", "admin")).toBe(true); });
});
describe("comissão do Cofre", () => {
  it("5% de 250 000 Kz dá 12 500 Kz e 237 500 Kz líquidos", () => expect(vaultBreakdown(250000, 5)).toEqual({ fee: 12500, total: 262500, sellerNet: 237500 }));
  it("comprovativo tem de corresponder ao total pago", () => { expect(receiptMatchesTotal(262500, 250000, 12500)).toBe(true); expect(receiptMatchesTotal(250000, 250000, 12500)).toBe(false); });
});
