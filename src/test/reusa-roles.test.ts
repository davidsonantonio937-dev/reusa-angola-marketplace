import { describe, expect, it } from "vitest";
import { canOpenPanel, receiptMatchesTotal, vaultBreakdown } from "@/lib/reusa-demo";
describe("permissões por perfil", () => {
  it("comprador não pode publicar anúncios", () => expect(canOpenPanel("buyer", "publish")).toBe(false));
  it("vendedor pode publicar anúncios", () => expect(canOpenPanel("seller", "publish")).toBe(true));
  it("visitante não pode usar o chat", () => expect(canOpenPanel("guest", "chat")).toBe(false));
  it("só administradores abrem o painel admin", () => { expect(canOpenPanel("seller", "admin")).toBe(false); expect(canOpenPanel("admin", "admin")).toBe(true); });
  it("comprador pode abrir verificação", () => expect(canOpenPanel("buyer", "identity")).toBe(true));
  it("agente não publica nem usa carteira de comprador", () => { expect(canOpenPanel("agent", "publish")).toBe(false); expect(canOpenPanel("agent", "wallet")).toBe(false); });
  it("painel de agente é exclusivo", () => { expect(canOpenPanel("agent", "agent")).toBe(true); expect(canOpenPanel("buyer", "agent")).toBe(false); });
});
describe("comissão do Cofre", () => {
  it("5% de 250 000 Kz dá 12 500 Kz e 237 500 Kz líquidos", () => expect(vaultBreakdown(250000, 5)).toEqual({ fee: 12500, total: 262500, sellerNet: 237500 }));
  it("comprovativo tem de corresponder ao total pago", () => { expect(receiptMatchesTotal(262500, 250000, 12500)).toBe(true); expect(receiptMatchesTotal(250000, 250000, 12500)).toBe(false); });
});
