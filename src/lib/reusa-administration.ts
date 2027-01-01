/** Pure rules for administrative decisions; database functions enforce real permissions. */
export type MeasureAction =
  | "warn"
  | "limit_chat"
  | "limit_buy"
  | "limit_sell"
  | "suspend"
  | "ban"
  | "reactivate"
  | "reverify";
export type AccountControl = {
  status: string;
  reason: string;
  suspended_until: string | null;
  chat_limited: boolean;
  buying_limited: boolean;
  selling_limited: boolean;
};
export function accountActionAllowed(
  control: AccountControl | undefined,
  scope: "buy" | "sell" | "chat" | "account",
  now: number,
) {
  if (!control) return true;
  if (
    control.status === "banned" ||
    (control.status === "suspended" &&
      (!control.suspended_until || Date.parse(control.suspended_until) > now))
  )
    return false;
  return !(
    (scope === "buy" && control.buying_limited) ||
    (scope === "sell" && control.selling_limited) ||
    (scope === "chat" && control.chat_limited)
  );
}
export function measureError(
  actor: string,
  target: string,
  reason: string,
  action: MeasureAction,
  firstApprover?: string,
) {
  if (!actor || !target || actor === target) return "self";
  if (reason.trim().length < 5) return "reason";
  if (action === "ban" && firstApprover === actor) return "independent";
  return null;
}
export function verificationDataError(
  d: {
    consent: boolean;
    phone: string;
    name: string;
    number: string;
    birth: string;
    expiry: string;
    front: boolean;
    back: boolean;
    selfie: boolean;
  },
  now: Date,
) {
  if (!d.consent) return "consent";
  if (!/^9\d{8}$/.test(d.phone)) return "phone";
  if (d.name.trim().length < 3 || d.number.trim().length < 3 || !d.birth || !d.expiry)
    return "details";
  const adult = new Date(now);
  adult.setUTCFullYear(adult.getUTCFullYear() - 18);
  if (!Number.isFinite(Date.parse(d.birth)) || Date.parse(d.birth) > adult.getTime()) return "age";
  if (
    !Number.isFinite(Date.parse(d.expiry)) ||
    Date.parse(d.expiry) < Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  )
    return "expiry";
  if (!d.front || !d.back || !d.selfie) return "files";
  return null;
}
export function smsCheck(
  entered: string,
  expected: string,
  issued: number,
  attempts: number,
  now: number,
) {
  if (attempts >= 3) return "locked";
  if (now - issued >= 300000) return "expired";
  return /^\d{6}$/.test(entered) && entered === expected ? "confirmed" : "incorrect";
}
export const ADMIN_AREAS = [
  "dashboard",
  "users",
  "verification",
  "points",
  "listings",
  "reports",
  "finance",
  "disputes",
  "settings",
  "audit",
  "support",
] as const;
export type AdminArea = (typeof ADMIN_AREAS)[number];
export const ADMIN_LABELS = {
  pt: {
    dashboard: "Dashboard",
    users: "Utilizadores",
    verification: "Verificações",
    points: "Agentes e Pontos",
    listings: "Anúncios e Passaportes",
    reports: "Denúncias",
    finance: "Gestão Financeira",
    disputes: "Disputas",
    settings: "Configurações",
    audit: "Auditoria",
    support: "Pedidos de apoio",
  },
  en: {
    dashboard: "Dashboard",
    users: "Users",
    verification: "Verifications",
    points: "Agents & Safe Points",
    listings: "Listings & Passports",
    reports: "Reports",
    finance: "Financial Management",
    disputes: "Disputes",
    settings: "Settings",
    audit: "Audit",
    support: "Support requests",
  },
};
export const MEASURE_LABELS = {
  pt: {
    warn: "Advertir",
    limit_chat: "Limitar chat",
    limit_buy: "Limitar compras",
    limit_sell: "Limitar vendas",
    suspend: "Suspender",
    ban: "Banir",
    reactivate: "Reativar",
    reverify: "Exigir nova verificação",
  },
  en: {
    warn: "Warn",
    limit_chat: "Limit chat",
    limit_buy: "Limit purchases",
    limit_sell: "Limit sales",
    suspend: "Suspend",
    ban: "Ban",
    reactivate: "Reactivate",
    reverify: "Require new verification",
  },
};
export const STATUS_LABELS: Record<string, [string, string]> = {
  active: ["Ativo", "Active"],
  pending: ["Pendente", "Pending"],
  manual_review: ["Em revisão manual", "Manual review"],
  approved_demo: ["Aprovado em demonstração", "Approved in demo"],
  rejected: ["Rejeitado", "Rejected"],
  banned: ["Banido", "Banned"],
  suspended: ["Suspenso", "Suspended"],
  applied: ["Aplicada", "Applied"],
  open: ["Aberto", "Open"],
  answered: ["Respondido", "Answered"],
  paused: ["Pausado", "Paused"],
  removed: ["Removido", "Removed"],
  sold: ["Vendido", "Sold"],
};
export const statusLabel = (value: string, lang: "pt" | "en") =>
  STATUS_LABELS[value]?.[lang === "pt" ? 0 : 1] ?? value;
