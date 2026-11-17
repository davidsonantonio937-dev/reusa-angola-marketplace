import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REUSA AO — Compra e venda com confiança" },
      { name: "description", content: "O marketplace de segunda mão feito para Angola. Descobre bons negócios, vendedores avaliados e produtos com passaporte." },
      { property: "og:title", content: "REUSA AO — Compra e venda com confiança" },
      { property: "og:description", content: "Produtos em segunda mão, vendedores avaliados e negócios mais seguros em Angola." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <div data-testid="reusa-ao-root" />;
}