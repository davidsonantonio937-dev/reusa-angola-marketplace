import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Ajuda e regras — REUSA AO" },
      { name: "description", content: "Como funciona a compra protegida, dicas de segurança, termos, privacidade e política contra burlas da REUSA AO." },
      { property: "og:title", content: "Ajuda e regras — REUSA AO" },
      { property: "og:description", content: "Compra protegida, dicas de segurança e regras da plataforma REUSA AO." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HelpPage,
});

const sectionsPt = [
  { id: "compra", title: "Como funciona a compra protegida", body: ["Pagas à REUSA AO e o valor fica no Cofre, associado à compra.", "O vendedor deposita o produto no Ponto Seguro, onde um Agente o inspeciona.", "Testas o produto no Ponto e só entregas o código secreto de 4 dígitos se aceitares.", "Neste protótipo, pagamentos, Cofre, SMS e verificações são simulados: não transfiras dinheiro real."] },
  { id: "dicas", title: "Dicas de segurança", body: ["Negocia e paga só pela REUSA AO. Fora da plataforma não há proteção e a REUSA AO não se responsabiliza por burlas.", "Nunca partilhes o código secreto antes de testar o produto.", "Desconfia de preços muito abaixo do valor de referência.", "Consulta o Passaporte do produto antes de comprar."] },
  { id: "problema", title: "O que fazer em caso de problema", body: ["Se o produto não corresponder ao anúncio, não entregues o código e regista o problema com o Agente.", "Uma disputa congela o valor no Cofre até decisão de dois administradores diferentes.", "Podes denunciar anúncios, mensagens ou utilizadores a partir do produto ou da conversa."] },
  { id: "termos", title: "Termos e Condições (resumo)", body: ["Registo e sessão são obrigatórios para comprar, vender, negociar ou conversar.", "Ninguém pode comprar o próprio anúncio.", "A plataforma reduz o risco de burla, mas não afirma eliminá-lo."] },
  { id: "privacidade", title: "Política de Privacidade (resumo)", body: ["Telefone, email e BI nunca aparecem a outros utilizadores.", "As conversas podem ser analisadas automaticamente para detetar tentativas de negócio fora da plataforma; só pessoal autorizado lê mensagens sinalizadas ou ligadas a disputas.", "Documentos e fotografias de verificação são confidenciais."] },
  { id: "burlas", title: "Política contra burlas e negócios fora da plataforma", body: ["Na demonstração, regras de texto ocultam contactos explícitos no chat.", "Propostas para pagar por fora ou falar noutras redes geram um aviso aos dois utilizadores.", "A análise por IA e a sinalização persistente à administração aguardam integração. As decisões serão humanas, com motivo registado."] },
];

const sectionsEn = [
 { id: "compra", title: "How protected purchases work", body: ["Payment is held in the REUSA AO Vault for the purchase.", "The seller deposits the product at the Safe Point, where an agent inspects it.", "Test the product before sharing the four-digit release code.", "Payments, Vault, SMS and identity checks are simulated in this prototype. Do not transfer real money."] },
 { id: "dicas", title: "Safety tips", body: ["Negotiate and pay only through REUSA AO. Off-platform deals have no protection and REUSA AO is not responsible for scams.", "Never share the release code before testing the product.", "Be cautious of prices far below reference values.", "Check the product passport before buying."] },
 { id: "problema", title: "If something goes wrong", body: ["If the product differs from its listing, do not share the code. Report the issue to the agent.", "A dispute freezes funds until two different administrators review the case.", "Report listings, messages or users from the product or conversation."] },
 { id: "termos", title: "Terms and conditions — draft summary", body: ["An account and active session are required to buy, sell, negotiate or chat.", "You cannot buy your own listing.", "Protection reduces risk but does not eliminate it. These summaries require legal review before production use."] },
 { id: "privacidade", title: "Privacy policy — draft summary", body: ["Phone numbers, emails and identity documents are never part of public profiles.", "Planned server-side conversation analysis will flag off-platform deals. It is not yet connected.", "Identity documents are confidential. No real documents should be submitted to the demo."] },
 { id: "burlas", title: "Anti-scam and off-platform policy", body: ["In the demo, text rules mask explicit phone numbers, emails and links.", "Off-platform proposals trigger warnings; AI analysis and administrative escalation await integration.", "Human administrators, not AI alone, decide account measures with a recorded reason."] },
];

function HelpPage() {
  const [lang, setLang] = React.useState<"pt" | "en">("pt");
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => { setLang(localStorage.getItem("reusa-language") === "en" ? "en" : "pt"); setDark(localStorage.getItem("reusa-theme") === "dark"); }, []);
  const sections = lang === "pt" ? sectionsPt : sectionsEn;
  return (
    <div className={dark ? "theme-dark" : ""}>

    <main className="page-shell interior-page help-page">
      <div className="form-footer-actions"><Link to="/" className="breadcrumbs">← {lang === "pt" ? "Voltar ao início" : "Back to home"}</Link><button className="icon-button" onClick={() => { const next = lang === "pt" ? "en" : "pt"; setLang(next); localStorage.setItem("reusa-language",next); }}>PT | EN</button><button className="icon-button" onClick={() => { setDark(!dark); localStorage.setItem("reusa-theme",!dark ? "dark" : "light"); }}>{dark ? "☀" : "☾"}</button></div>
      <div className="dashboard-intro">
        <div>
          <div className="eyebrow">REUSA AO · AJUDA</div>
          <h1>{lang === "pt" ? "Centro de ajuda" : "Help center"}</h1>
          <p>{lang === "pt" ? "Compra protegida, segurança e regras da plataforma. Resumos preliminares: aguardam revisão jurídica." : "Protected purchases, safety and platform rules. Draft summaries await legal review."}</p>
        </div>
      </div>
      <nav className="help-index" aria-label="Secções da ajuda">
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>{section.title}</a>
        ))}
      </nav>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="trust-record">
          <h2>{section.title}</h2>
          <ul>
            {section.body.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
    </main></div>
  );
}
