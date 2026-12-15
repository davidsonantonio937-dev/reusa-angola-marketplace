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

const sections = [
  { id: "compra", title: "Como funciona a compra protegida", body: ["Pagas à REUSA AO e o valor fica no Cofre, associado à compra.", "O vendedor deposita o produto no Ponto Seguro, onde um Agente o inspeciona.", "Testas o produto no Ponto e só entregas o código secreto de 4 dígitos se aceitares.", "Neste protótipo, pagamentos, Cofre, SMS e verificações são simulados: não transfiras dinheiro real."] },
  { id: "dicas", title: "Dicas de segurança", body: ["Negocia e paga só pela REUSA AO. Fora da plataforma não há proteção e a REUSA AO não se responsabiliza por burlas.", "Nunca partilhes o código secreto antes de testar o produto.", "Desconfia de preços muito abaixo do valor de referência.", "Consulta o Passaporte do produto antes de comprar."] },
  { id: "problema", title: "O que fazer em caso de problema", body: ["Se o produto não corresponder ao anúncio, não entregues o código e regista o problema com o Agente.", "Uma disputa congela o valor no Cofre até decisão de dois administradores diferentes.", "Podes denunciar anúncios, mensagens ou utilizadores a partir do produto ou da conversa."] },
  { id: "termos", title: "Termos e Condições (resumo)", body: ["Registo e sessão são obrigatórios para comprar, vender, negociar ou conversar.", "Ninguém pode comprar o próprio anúncio.", "A plataforma reduz o risco de burla, mas não afirma eliminá-lo."] },
  { id: "privacidade", title: "Política de Privacidade (resumo)", body: ["Telefone, email e BI nunca aparecem a outros utilizadores.", "As conversas podem ser analisadas automaticamente para detetar tentativas de negócio fora da plataforma; só pessoal autorizado lê mensagens sinalizadas ou ligadas a disputas.", "Documentos e fotografias de verificação são confidenciais."] },
  { id: "burlas", title: "Política contra burlas e negócios fora da plataforma", body: ["Contactos partilhados no chat são ocultados automaticamente.", "Propostas para pagar por fora ou falar noutras redes geram um aviso aos dois utilizadores.", "Sinais repetidos são enviados à administração, que decide as medidas com motivo registado."] },
];

function HelpPage() {
  return (
    <main className="page-shell interior-page help-page">
      <Link to="/" className="breadcrumbs">← Voltar ao início</Link>
      <div className="dashboard-intro">
        <div>
          <div className="eyebrow">REUSA AO · AJUDA</div>
          <h1>Centro de ajuda</h1>
          <p>Compra protegida, segurança e regras da plataforma.</p>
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
    </main>
  );
}
