import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Shield,
  Users,
  ClipboardCheck,
  Search,
  RefreshCw,
  ArrowLeft,
  LoaderCircle,
  LockKeyhole,
  Activity,
  FileText,
  MapPin,
  Settings,
  ChevronRight,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useWorkspace, type DemoMeasure } from "./workspace-context";
import { DisputeDemo } from "./trust-panels";
import {
  ADMIN_AREAS,
  ADMIN_LABELS,
  MEASURE_LABELS,
  measureError,
  statusLabel,
  type AdminArea,
  type MeasureAction,
} from "@/lib/reusa-administration";
import type { Listing } from "@/lib/reusa-demo";
import { toast } from "sonner";
type Lang = "pt" | "en";
type Row = Record<string, unknown>;
const text = (row: Row, key: string) => (typeof row[key] === "string" ? (row[key] as string) : "");
const numeric = (row: Row, key: string) =>
  typeof row[key] === "number" ? (row[key] as number) : 0;
const asRows = (data: unknown, key = "rows"): Row[] => {
  if (!data || typeof data !== "object") return [];
  const value = (data as Row)[key];
  return Array.isArray(value) ? (value.filter((v) => v && typeof v === "object") as Row[]) : [];
};
const currency = (n: number) => `${n.toLocaleString("pt-AO")} Kz`;
export function AdminWorkspace({
  lang,
  demo,
  userId,
  listings,
  onModerate,
}: {
  lang: Lang;
  demo: boolean;
  userId: string;
  listings: Listing[];
  onModerate: (id: string, status: string) => Promise<void>;
}) {
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const labels = ADMIN_LABELS[lang];
  const { workspace, setWorkspace } = useWorkspace();
  const cache = useQueryClient();
  const [area, setArea] = React.useState<AdminArea>("dashboard");
  const [search, setSearch] = React.useState("");
  const [page, setPage] = React.useState(0);
  const [actor, setActor] = React.useState("demo-admin");
  const [selected, setSelected] = React.useState<Row | null>(null);
  const [fileTab, setFileTab] = React.useState("summary");
  const [action, setAction] = React.useState<MeasureAction>("warn");
  const [reason, setReason] = React.useState("");
  const [until, setUntil] = React.useState("");
  const [confirm, setConfirm] = React.useState(false);
  const [pendingBan, setPendingBan] = React.useState<DemoMeasure | Row | null>(null);
  const [preview, setPreview] = React.useState<string[]>([]);
  const [settingKey, setSettingKey] = React.useState("commission_percent");
  const [settingValue, setSettingValue] = React.useState("5");
  const [grantTarget, setGrantTarget] = React.useState("");
  const [grantAreas, setGrantAreas] = React.useState<string[]>([
    "users",
    "verification",
    "listings",
    "audit",
  ]);
  const access = useQuery({
    queryKey: ["admin-access", userId],
    enabled: !demo,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("admin_permissions")
        .select("principal,areas")
        .eq("user_id", userId)
        .single();
      if (error) throw new Error("permission");
      return data;
    },
  });
  const allowed = (a: AdminArea) =>
    demo || access.data?.principal || a === "dashboard" || access.data?.areas.includes(a);
  const remote = useQuery({
    queryKey: ["admin-workspace", userId, area, page, search],
    enabled: !demo && Boolean(access.data) && Boolean(allowed(area)),
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_workspace", {
        area,
        page_number: page,
        search_text: search,
      });
      if (error) throw new Error("load");
      return data;
    },
  });
  const detail = useQuery({
    queryKey: ["admin-user-file", selected?.["id"]],
    enabled: !demo && area === "users" && Boolean(selected),
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_user_file", {
        target: String(selected?.["id"]),
      });
      if (error) throw new Error("load");
      return data;
    },
  });
  const settings = useQuery({
    queryKey: ["marketplace-settings"],
    enabled: !demo && area === "settings",
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marketplace_settings")
        .select("key,value")
        .order("key");
      if (error) throw new Error("load");
      return data;
    },
  });
  React.useEffect(() => {
    if (demo) return;
    const channels = [
      "administrative_measures",
      "verification_submissions",
      "support_requests",
      "audit_events",
      "listings",
      "reports",
    ].map((table) =>
      supabase
        .channel(`admin-${table}-${crypto.randomUUID()}`)
        .on(
          "postgres_changes",
          { event: table === "audit_events" ? "INSERT" : "*", schema: "public", table },
          () => {
            void cache.invalidateQueries({ queryKey: ["admin-workspace"] });
            void cache.invalidateQueries({ queryKey: ["admin-user-file"] });
          },
        )
        .subscribe(),
    );
    return () => {
      channels.forEach((c) => void supabase.removeChannel(c));
    };
  }, [demo, userId, cache]);
  function log(actionName: string, target: string, message: string) {
    setWorkspace((w) => ({
      ...w,
      audit: [
        {
          id: crypto.randomUUID(),
          actor,
          action: actionName,
          target,
          reason: message,
          date: new Date().toISOString(),
        },
        ...w.audit,
      ],
    }));
  }
  function go(a: AdminArea) {
    setArea(a);
    setSelected(null);
    setSearch("");
    setPage(0);
    setReason("");
    setPreview([]);
  }
  const demoRows: Row[] =
    area === "users"
      ? workspace.users.map((u) => ({
          id: u.id,
          full_name: u.name,
          phone: u.phone,
          status: u.control.status,
          reason: u.control.reason,
          identity_verified: u.verified,
          roles: [u.role],
        }))
      : area === "verification"
        ? workspace.verifications.map((v) => ({
            id: v.id,
            user_id: v.userId,
            full_name: v.name,
            document_number: v.number,
            birth_date: v.birth,
            expiry_date: v.expiry,
            status: v.status,
            reason: v.reason,
            front_path: v.front,
            back_path: v.back,
            selfie_path: v.selfie,
          }))
        : area === "listings"
          ? listings.map((l) => ({
              id: l.id,
              title: l.title,
              seller_id: l.sellerId ?? (l.seller === "Ana Manuel" ? "demo-seller" : "demo-pending"),
              seller_display_name: l.seller,
              price_kz: l.price,
              status: l.status ?? "active",
              category: l.category,
              passport_code: l.passport,
            }))
          : area === "audit"
            ? workspace.audit.map((a) => ({
                id: a.id,
                actor_name: workspace.users.find((u) => u.id === a.actor)?.name ?? a.actor,
                action: a.action,
                target_id: a.target,
                reason: a.reason,
                created_at: a.date,
              }))
            : area === "support"
              ? workspace.support.map((r) => ({
                  id: r.id,
                  user_id: r.userId,
                  subject: r.subject,
                  description: r.description,
                  status: r.status,
                  response: r.response,
                  related_measure: r.measure,
                }))
              : [];
  const filtered = demoRows.filter((row) =>
    JSON.stringify(row).toLocaleLowerCase().includes(search.toLocaleLowerCase()),
  );
  const rows = demo ? filtered.slice(page * 25, page * 25 + 25) : asRows(remote.data);
  const total = demo
    ? filtered.length
    : remote.data && typeof remote.data === "object"
      ? numeric(remote.data as Row, "count")
      : 0;
  const measures = demo
    ? workspace.measures
        .filter((m) => m.target === text(selected ?? {}, "id"))
        .map((m) => ({
          id: m.id,
          action: m.action,
          reason: m.reason,
          status: m.status,
          proposed_by: m.actor,
          approved_by: m.second,
          expires_at: m.until,
        }))
    : asRows(detail.data, "measures");
  const pending = demo
    ? workspace.measures.filter((m) => m.action === "ban" && m.status === "pending")
    : measures.filter((m) => m["action"] === "ban" && m["status"] === "pending");
  const commit = useMutation({
    mutationFn: async () => {
      if (!selected) throw new Error("target");
      const target = text(selected, "id");
      const first = pendingBan
        ? demo
          ? (pendingBan as DemoMeasure).actor
          : text(pendingBan as Row, "proposed_by")
        : undefined;
      const e = measureError(demo ? actor : userId, target, reason, action, first);
      if (e) throw new Error(e);
      if (action === "suspend" && (!until || Date.parse(until) <= Date.now()))
        throw new Error("deadline");
      if (!demo) {
        const { error } = await supabase.rpc("admin_apply_measure", {
          target,
          measure_action: action,
          measure_reason: reason,
          ...(action === "suspend" ? { until_time: new Date(until).toISOString() } : {}),
          ...(pendingBan ? { second_approval: text(pendingBan as Row, "id") } : {}),
        });
        if (error) throw new Error("save");
        return;
      }
      const isPending = action === "ban" && !pendingBan;
      const date = new Date().toISOString();
      const id = pendingBan ? (pendingBan as DemoMeasure).id : crypto.randomUUID();
      setWorkspace((w) => ({
        ...w,
        measures: pendingBan
          ? w.measures.map((m) => (m.id === id ? { ...m, second: actor, status: "applied" } : m))
          : [
              {
                id,
                target,
                action,
                reason,
                actor,
                second: null,
                status: isPending ? "pending" : "applied",
                until: action === "suspend" ? new Date(until).toISOString() : null,
                date,
              },
              ...w.measures,
            ],
        users: isPending
          ? w.users
          : w.users.map((u) => {
              if (u.id !== target) return u;
              const c = { ...u.control, reason };
              if (action === "ban") c.status = "banned";
              if (action === "suspend") {
                c.status = "suspended";
                c.suspended_until = new Date(until).toISOString();
              }
              if (action === "reactivate") {
                c.status = "active";
                c.suspended_until = null;
                c.chat_limited = false;
                c.buying_limited = false;
                c.selling_limited = false;
              }
              if (action === "limit_chat") c.chat_limited = true;
              if (action === "limit_buy") c.buying_limited = true;
              if (action === "limit_sell") c.selling_limited = true;
              return { ...u, control: c, verified: action === "reverify" ? false : u.verified };
            }),
        audit: [
          {
            id: crypto.randomUUID(),
            actor,
            action: `measure.${action}${isPending ? ".proposed" : ".applied"}`,
            target,
            reason,
            date,
          },
          ...w.audit,
        ],
      }));
    },
    onSuccess: () => {
      toast.success(
        action === "ban" && !pendingBan
          ? t(
              "Proposta guardada. É necessário um segundo administrador.",
              "Proposal saved. A second administrator is required.",
            )
          : t("Medida aplicada e registada.", "Measure applied and recorded."),
      );
      setConfirm(false);
      setSelected(null);
      setReason("");
      setPendingBan(null);
      void cache.invalidateQueries({ queryKey: ["admin-workspace"] });
      void cache.invalidateQueries({ queryKey: ["account-control"] });
      void cache.invalidateQueries({ queryKey: ["admin-user-file"] });
    },
    onError: () =>
      toast.error(
        t(
          "Não foi possível aplicar. Confirma o motivo, o prazo e a aprovação independente.",
          "Could not apply. Check reason, deadline and independent approval.",
        ),
      ),
  });
  const review = useMutation({
    mutationFn: async (decision: "approved_demo" | "rejected") => {
      if (!selected || reason.trim().length < 5) throw new Error("reason");
      if (text(selected, "user_id") === (demo ? actor : userId)) throw new Error("self");
      if (!demo) {
        const { error } = await supabase.rpc("admin_review_verification", {
          submission: text(selected, "id"),
          decision,
          review_reason: reason,
        });
        if (error) throw new Error("save");
      } else {
        setWorkspace((w) => ({
          ...w,
          verifications: w.verifications.map((v) =>
            v.id === text(selected, "id") ? { ...v, status: decision, reason } : v,
          ),
          users: w.users.map((u) =>
            u.id === text(selected, "user_id")
              ? { ...u, verified: decision === "approved_demo" }
              : u,
          ),
        }));
        log(`verification.${decision}`, text(selected, "user_id"), reason);
      }
    },
    onSuccess: () => {
      toast.success(
        t(
          "Revisão guardada. Aprovação de demonstração não aprova identidade real.",
          "Review saved. Demo approval does not approve real identity.",
        ),
      );
      setSelected(null);
      setReason("");
      void cache.invalidateQueries({ queryKey: ["admin-workspace"] });
    },
    onError: () =>
      toast.error(
        t(
          "A revisão exige motivo e um revisor autorizado diferente do titular.",
          "Review requires a reason and an authorized reviewer other than the owner.",
        ),
      ),
  });
  const answer = useMutation({
    mutationFn: async () => {
      if (!selected || reason.trim().length < 5) throw new Error("reason");
      if (demo) {
        const m = workspace.measures.find((m) => m.id === text(selected, "related_measure"));
        if (m && (m.actor === actor || m.second === actor)) throw new Error("independent");
        setWorkspace((w) => ({
          ...w,
          support: w.support.map((r) =>
            r.id === text(selected, "id") ? { ...r, response: reason, status: "answered" } : r,
          ),
        }));
        log("support.answered", text(selected, "user_id"), reason);
      } else {
        const { error } = await supabase.rpc("admin_answer_support", {
          request_id: text(selected, "id"),
          answer: reason,
        });
        if (error) throw new Error("save");
      }
    },
    onSuccess: () => {
      setSelected(null);
      setReason("");
      toast.success(t("Resposta enviada.", "Reply sent."));
      void cache.invalidateQueries({ queryKey: ["admin-workspace"] });
    },
    onError: () =>
      toast.error(
        t(
          "A contestação exige um revisor diferente e uma resposta com motivo.",
          "An appeal requires a different reviewer and a reasoned response.",
        ),
      ),
  });
  const moderate = useMutation({
    mutationFn: async (status: string) => {
      if (!selected || reason.trim().length < 5) throw new Error("reason");
      await onModerate(text(selected, "id"), status);
      if (demo) log(`listing.${status}`, text(selected, "id"), reason);
      else {
        const { error } = await supabase.rpc("admin_moderate_listing", {
          listing: text(selected, "id"),
          new_status: status,
          moderation_reason: reason,
        });
        if (error) throw new Error("save");
      }
    },
    onSuccess: () => {
      setSelected(null);
      setReason("");
      toast.success(t("Anúncio atualizado.", "Listing updated."));
      void cache.invalidateQueries({ queryKey: ["admin-workspace"] });
      void cache.invalidateQueries({ queryKey: ["marketplace-listings"] });
    },
    onError: () =>
      toast.error(
        t(
          "Não foi possível alterar. Verifica Passaporte, compra em curso e motivo.",
          "Could not change. Check passport, ongoing purchase and reason.",
        ),
      ),
  });
  const saveSetting = useMutation({
    mutationFn: async () => {
      const value = Number(settingValue);
      if (!Number.isFinite(value) || value < 0 || reason.trim().length < 5)
        throw new Error("value");
      if (demo) {
        setWorkspace((w) => ({ ...w, settings: { ...w.settings, [settingKey]: value } }));
        log("setting.updated", settingKey, reason);
      } else {
        const { error } = await supabase.rpc("admin_save_setting", {
          setting_key: settingKey,
          setting_value: value,
          change_reason: reason,
        });
        if (error) throw new Error("save");
      }
    },
    onSuccess: () => {
      toast.success(t("Configuração guardada.", "Setting saved."));
      setReason("");
      void cache.invalidateQueries({ queryKey: ["marketplace-settings"] });
    },
    onError: () => toast.error(t("Confirma o valor e o motivo.", "Check value and reason.")),
  });
  const grant = useMutation({
    mutationFn: async () => {
      if (!grantTarget) throw new Error("target");
      if (demo) {
        log("admin.authorized", grantTarget, grantAreas.join(", "));
        return;
      }
      const { error } = await supabase.rpc("admin_grant_access", {
        target: grantTarget,
        allowed_areas: grantAreas,
        make_principal: false,
      });
      if (error) throw new Error("permission");
    },
    onSuccess: () =>
      toast.success(t("Acesso administrativo autorizado.", "Administrative access authorized.")),
    onError: () =>
      toast.error(
        t(
          "Só o Administrador Principal pode autorizar outra conta existente.",
          "Only the Principal Administrator may authorize another existing account.",
        ),
      ),
  });
  async function openFiles(row: Row) {
    setPreview([]);
    const paths = ["front_path", "back_path", "selfie_path"]
      .map((k) => text(row, k))
      .filter(Boolean);
    if (demo) {
      setPreview(paths);
      return;
    }
    if (!paths.length) return;
    const { data, error } = await supabase.storage
      .from("account-verification-private")
      .createSignedUrls(paths, 60);
    if (error) {
      toast.error(
        t("Não foi possível abrir os ficheiros privados.", "Could not open private files."),
      );
      return;
    }
    setPreview(data?.map((d) => d.signedUrl).filter((s): s is string => Boolean(s)) ?? []);
  }
  const dashboard = demo
    ? {
        users: workspace.users.length,
        active_listings: listings.filter((l) => !l.status || l.status === "active").length,
        pending_listings: listings.filter((l) => l.status === "pending").length,
        verifications: workspace.verifications.filter((v) => v.status === "manual_review").length,
        reports: 0,
        support: workspace.support.filter((r) => r.status === "open").length,
      }
    : (remote.data as Row | undefined);
  if (access.isError && !demo)
    return (
      <main className="page-shell interior-page">
        <h1>{t("Sem permissão", "No permission")}</h1>
        <p>
          {t(
            "Esta conta não tem permissões administrativas atribuídas.",
            "This account has no assigned administrative permissions.",
          )}
        </p>
        <Button onClick={() => access.refetch()}>{t("Tentar de novo", "Try again")}</Button>
      </main>
    );
  return (
    <main className="page-shell interior-page admin-workspace">
      <header className="admin-top">
        <div>
          <div className="eyebrow">REUSA AO · ADMIN</div>
          <h1>{t("Administração", "Administration")}</h1>
          <p>
            {t(
              "Gestão com motivos, responsabilidade e histórico.",
              "Management with reasons, accountability and history.",
            )}
          </p>
        </div>
        <span className="admin-mode">
          <Shield size={18} />
          {demo ? t("SIMULADO", "SIMULATED") : t("Conta autorizada", "Authorized account")}
        </span>
      </header>
      {demo && (
        <div className="privacy-callout">
          <label>
            {t("Administrador ativo (simulado)", "Active administrator (simulated)")}
            <select
              aria-label={t("Administrador ativo", "Active administrator")}
              value={actor}
              onChange={(e) => setActor(e.target.value)}
            >
              <option value="demo-admin">
                {t("Administrador Principal", "Principal Administrator")}
              </option>
              <option value="demo-admin-2">
                {t("Segundo Administrador", "Second Administrator")}
              </option>
            </select>
          </label>
          <span>
            {t(
              "Dados fictícios. Não altera contas ou dinheiro reais.",
              "Fictional data. Does not change real accounts or money.",
            )}
          </span>
        </div>
      )}
      <div className="admin-layout">
        <nav
          className="admin-sidebar"
          aria-label={t("Áreas administrativas", "Administrative areas")}
        >
          {ADMIN_AREAS.filter(allowed).map((a) => (
            <button key={a} aria-current={area === a ? "page" : undefined} onClick={() => go(a)}>
              <span>{labels[a]}</span>
              <ChevronRight size={14} />
            </button>
          ))}
        </nav>
        <section className="admin-content">
          <div className="admin-toolbar">
            <h2>{labels[area]}</h2>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                void remote.refetch();
                void access.refetch();
              }}
              disabled={demo}
            >
              <RefreshCw size={15} />
              {t("Atualizar", "Refresh")}
            </Button>
          </div>
          {area !== "dashboard" && (
            <Input
              aria-label={t("Pesquisar na administração", "Search administration")}
              placeholder={t("Pesquisar nome, número ou ação…", "Search name, number or action…")}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          )}
          {!demo && (access.isPending || remote.isPending) && (
            <div className="admin-skeleton" role="status">
              {t("A carregar…", "Loading…")}
              <div />
              <div />
              <div />
            </div>
          )}
          {!demo && remote.isError && (
            <div role="alert">
              <p>
                {t(
                  "Não foi possível carregar esta área. Confirma a permissão ou tenta novamente.",
                  "Could not load this area. Check permission or try again.",
                )}
              </p>
              <Button onClick={() => remote.refetch()}>{t("Tentar de novo", "Try again")}</Button>
            </div>
          )}
          {area === "dashboard" && dashboard && (
            <>
              <div className="admin-metrics">
                {(
                  [
                    ["users", "users"],
                    ["active_listings", "listings"],
                    ["pending_listings", "listings"],
                    ["verifications", "verification"],
                    ["reports", "reports"],
                    ["support", "support"],
                  ] as const
                )
                  .filter(([, a]) => allowed(a))
                  .map(([key, a]) => (
                    <button key={key} onClick={() => go(a)}>
                      <span>
                        {key === "active_listings"
                          ? t("Anúncios ativos", "Active listings")
                          : key === "pending_listings"
                            ? t("Anúncios pendentes", "Pending listings")
                            : labels[a]}
                      </span>
                      <strong>{String((dashboard as Row)[key] ?? "—")}</strong>
                      <ArrowLeft size={18} />
                    </button>
                  ))}
              </div>
              <section className="trust-record">
                <h3>
                  <Activity size={18} />
                  {t("Em curso agora", "In progress now")}
                </h3>
                <p>
                  {t(
                    "Verificações, medidas e pedidos atualizam com os registos da plataforma.",
                    "Verifications, measures and requests update with platform records.",
                  )}
                </p>
                {demo && pending.length > 0 ? (
                  <p>
                    {pending.length} ·{" "}
                    {t(
                      "Banimentos a aguardar segundo administrador",
                      "Bans awaiting a second administrator",
                    )}
                  </p>
                ) : (
                  <p>
                    {t(
                      "Consulta as filas pelos cartões acima. Pagamentos e custódia continuam simulados.",
                      "Open queues using the cards above. Payments and custody remain simulated.",
                    )}
                  </p>
                )}
              </section>
            </>
          )}
          {["users", "verification", "listings", "audit", "support", "reports", "finance"].includes(
            area,
          ) && (
            <>
              <div className="admin-records">
                {rows.map((row) => (
                  <article key={text(row, "id")} className="admin-record">
                    <div>
                      <strong>
                        {text(row, "full_name") ||
                          text(row, "title") ||
                          text(row, "subject") ||
                          text(row, "action") ||
                          text(row, "id")}
                      </strong>
                      <p>
                        {statusLabel(text(row, "status"), lang)}
                        {area === "audit" ? ` · ${text(row, "actor_name")}` : ""}
                        {area === "listings" ? ` · ${currency(numeric(row, "price_kz"))}` : ""}
                      </p>
                      <small>{text(row, "reason") || text(row, "created_at")}</small>
                    </div>
                    {area !== "audit" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelected(row);
                          setFileTab("summary");
                          setReason("");
                          setPendingBan(null);
                          if (area === "verification") void openFiles(row);
                        }}
                      >
                        {area === "users"
                          ? t("Abrir ficha", "Open profile")
                          : t("Ver detalhes", "View details")}
                      </Button>
                    )}
                  </article>
                ))}
              </div>
              {rows.length === 0 && (!remote.isPending || demo) && (
                <div className="empty-state">
                  <ClipboardCheck />
                  <p>{t("Sem registos nesta lista.", "No records in this list.")}</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearch("");
                      setPage(0);
                    }}
                  >
                    {t("Limpar pesquisa", "Clear search")}
                  </Button>
                </div>
              )}
              {total > 25 && (
                <div className="form-footer-actions">
                  <Button
                    variant="outline"
                    disabled={page === 0}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    {t("Anterior", "Previous")}
                  </Button>
                  <span>
                    {page + 1} / {Math.ceil(total / 25)}
                  </span>
                  <Button
                    variant="outline"
                    disabled={(page + 1) * 25 >= total}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    {t("Seguinte", "Next")}
                  </Button>
                </div>
              )}
            </>
          )}
          {area === "users" && demo && pending.length > 0 && (
            <section className="trust-record">
              <h3>
                {t("Banimentos pendentes — segunda aprovação", "Pending bans — second approval")}
              </h3>
              {(pending as DemoMeasure[]).map((m) => (
                <article className="admin-record" key={m.id}>
                  <div>
                    <strong>{workspace.users.find((u) => u.id === m.target)?.name}</strong>
                    <p>
                      {m.reason} · {t("Primeiro administrador", "First administrator")}: {m.actor}
                    </p>
                  </div>
                  <Button
                    disabled={m.actor === actor}
                    onClick={() => {
                      const u = workspace.users.find((u) => u.id === m.target);
                      if (u) {
                        setSelected({ id: u.id, full_name: u.name, status: u.control.status });
                        setPendingBan(m);
                        setAction("ban");
                        setReason("");
                      }
                    }}
                  >
                    {t("Segunda aprovação", "Second approval")}
                  </Button>
                </article>
              ))}
            </section>
          )}
          {area === "settings" && (
            <section className="trust-record">
              <h3>
                <Settings size={18} />
                {t("Taxas, prazos e limites", "Fees, deadlines and limits")}
              </h3>
              <label>
                {t("Configuração", "Setting")}
                <select
                  aria-label={t("Configuração", "Setting")}
                  value={settingKey}
                  onChange={(e) => {
                    setSettingKey(e.target.value);
                    setSettingValue(
                      String(
                        (demo
                          ? workspace.settings[e.target.value]
                          : settings.data?.find((r) => r.key === e.target.value)?.value) ?? 0,
                      ),
                    );
                  }}
                >
                  {Object.keys(workspace.settings).map((key) => (
                    <option key={key} value={key}>
                      {key.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>
              </label>
              <Input
                aria-label={t("Valor da configuração", "Setting value")}
                type="number"
                min={0}
                value={settingValue}
                onChange={(e) => setSettingValue(e.target.value)}
              />
              <Textarea
                aria-label={t("Motivo da alteração", "Change reason")}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={t("Motivo obrigatório", "Required reason")}
              />
              <Button
                disabled={saveSetting.isPending || reason.trim().length < 5}
                onClick={() => saveSetting.mutate()}
              >
                {t("Guardar configuração", "Save setting")}
              </Button>
              {(demo || access.data?.principal) && (
                <>
                  <h3>{t("Autorizar administrador", "Authorize administrator")}</h3>
                  <p>
                    {t(
                      "Usa o identificador de uma conta existente; nunca se cria uma palavra-passe administrativa aqui.",
                      "Use an existing account ID; no administrative password is created here.",
                    )}
                  </p>
                  <Input
                    aria-label={t("Conta a autorizar", "Account to authorize")}
                    value={grantTarget}
                    onChange={(e) => setGrantTarget(e.target.value)}
                    placeholder={t("Identificador da conta", "Account ID")}
                  />
                  <div className="permission-grid">
                    {ADMIN_AREAS.filter((a) => a !== "dashboard").map((a) => (
                      <label key={a}>
                        <input
                          type="checkbox"
                          checked={grantAreas.includes(a)}
                          onChange={(e) =>
                            setGrantAreas((v) =>
                              e.target.checked ? [...v, a] : v.filter((k) => k !== a),
                            )
                          }
                        />
                        {labels[a]}
                      </label>
                    ))}
                  </div>
                  <Button disabled={!grantTarget || grant.isPending} onClick={() => grant.mutate()}>
                    {t("Autorizar acesso", "Authorize access")}
                  </Button>
                </>
              )}
            </section>
          )}
          {area === "disputes" &&
            (demo ? (
              <DisputeDemo lang={lang} />
            ) : (
              <div className="trust-record">
                <h3>{t("Disputas registadas", "Recorded disputes")}</h3>
                {rows.map((r) => (
                  <p key={text(r, "id")}>
                    {text(r, "id")} · {text(r, "dispute_reason")} ·{" "}
                    {currency(numeric(r, "product_price_kz"))}
                  </p>
                ))}
                <p>
                  {t(
                    "Decisões financeiras exigem integração autorizada e dois administradores.",
                    "Financial decisions require authorized integration and two administrators.",
                  )}
                </p>
                <Button disabled>
                  {t(
                    "Executar decisão — integração pendente",
                    "Execute decision — integration pending",
                  )}
                </Button>
              </div>
            ))}
          {area === "points" && (
            <section className="trust-record">
              <h3>
                <MapPin size={18} />
                {t("Agentes e Pontos Seguros", "Agents & Safe Points")}
              </h3>
              {demo ? (
                workspace.points.map((p) => (
                  <article key={p.id} className="admin-record">
                    <div>
                      <strong>{p.name}</strong>
                      <p>
                        {p.address} · {p.hours}
                      </p>
                      <p>{p.directions}</p>
                      <small>
                        {t("Cobertura", "Coverage")}: {currency(p.coverage)} · {p.status}
                      </small>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setWorkspace((w) => ({
                          ...w,
                          points: w.points.map((point) =>
                            point.id === p.id
                              ? {
                                  ...point,
                                  status:
                                    point.status === "active" ? "pending_suspension" : "active",
                                }
                              : point,
                          ),
                        }));
                        log(
                          "point.suspension.proposed",
                          p.id,
                          "Simulated review pending second administrator",
                        );
                        toast.success(
                          t(
                            "Pedido de revisão registado; exige segundo administrador.",
                            "Review request recorded; requires second administrator.",
                          ),
                        );
                      }}
                    >
                      {t("Pedir suspensão simulada", "Request simulated suspension")}
                    </Button>
                  </article>
                ))
              ) : (
                <p>
                  {t(
                    "Sem Pontos reais autorizados. Acordo, cobertura e operação física aguardam integração.",
                    "No authorized real Safe Points. Agreements, coverage and physical operations await integration.",
                  )}
                </p>
              )}
            </section>
          )}
        </section>
      </div>
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(v) => {
          if (!v) {
            setSelected(null);
            setPreview([]);
            setReason("");
          }
        }}
      >
        <DialogContent className="admin-dialog">
          <DialogHeader>
            <DialogTitle>
              {selected &&
                (text(selected, "full_name") ||
                  text(selected, "title") ||
                  text(selected, "subject") ||
                  t("Detalhes", "Details"))}
            </DialogTitle>
            <DialogDescription>
              {t(
                "Dados privados. Todas as decisões exigem motivo.",
                "Private data. Every decision requires a reason.",
              )}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <>
              {area === "users" && (
                <>
                  <div className="trust-tabs" role="tablist">
                    {[
                      ["summary", t("Resumo", "Summary")],
                      ["activity", t("Atividade", "Activity")],
                      [
                        "listings",
                        t("Anúncios, compras e vendas", "Listings, purchases and sales"),
                      ],
                      ["files", t("Ficheiros", "Files")],
                      ["conversations", t("Conversas", "Conversations")],
                      ["financial", t("Financeiro", "Financial")],
                      ["reports", t("Denúncias e disputas", "Reports and disputes")],
                      ["security", t("Segurança", "Security")],
                    ].map(([key, label]) => (
                      <button
                        key={key}
                        role="tab"
                        aria-selected={fileTab === key}
                        onClick={() => setFileTab(key ?? "summary")}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <section role="tabpanel">
                    {fileTab === "summary" ? (
                      <>
                        <p>
                          {statusLabel(text(selected, "status"), lang)} ·{" "}
                          {selected["identity_verified"]
                            ? t("Identidade aprovada", "Identity approved")
                            : t("Identidade não aprovada", "Identity not approved")}
                        </p>
                        <p>{text(selected, "reason")}</p>
                        <small>
                          {t("Identificador da conta", "Account ID")}: {text(selected, "id")}
                        </small>
                        {measures.map((m) => (
                          <article key={text(m, "id")}>
                            <strong>
                              {MEASURE_LABELS[lang][text(m, "action") as MeasureAction] ??
                                text(m, "action")}
                            </strong>{" "}
                            · {statusLabel(text(m, "status"), lang)}
                            <p>{text(m, "reason")}</p>
                            {m["status"] === "pending" && m["action"] === "ban" && (
                              <Button
                                disabled={text(m, "proposed_by") === userId}
                                onClick={() => {
                                  setPendingBan(m);
                                  setAction("ban");
                                }}
                              >
                                {t("Segunda aprovação", "Second approval")}
                              </Button>
                            )}
                          </article>
                        ))}
                      </>
                    ) : fileTab === "activity" ? (
                      asRows(detail.data, "audit").length ? (
                        asRows(detail.data, "audit").map((a) => (
                          <p key={text(a, "id")}>
                            {text(a, "created_at")} · {text(a, "action")} · {text(a, "reason")}
                          </p>
                        ))
                      ) : (
                        <p>{t("Sem eventos nesta ficha.", "No events on this profile.")}</p>
                      )
                    ) : fileTab === "listings" ? (
                      <>
                        {(demo
                          ? listings
                              .filter(
                                (l) =>
                                  l.sellerId === text(selected, "id") ||
                                  l.seller === text(selected, "full_name"),
                              )
                              .map((l) => ({
                                id: l.id,
                                title: l.title,
                                status: l.status ?? "active",
                              }))
                          : asRows(detail.data, "listings")
                        ).map((l) => (
                          <p key={text(l, "id")}>
                            {text(l, "title")} · {statusLabel(text(l, "status"), lang)}
                          </p>
                        ))}
                      </>
                    ) : fileTab === "conversations" ? (
                      <p>
                        <LockKeyhole size={18} />
                        {t(
                          "Conteúdo protegido. Só abre com sinalização, denúncia, disputa ou investigação autorizada e motivo registado. Nenhum conteúdo privado é exposto nesta ficha.",
                          "Protected content. Access requires a flag, report, dispute or authorized investigation with a recorded reason. No private content is exposed here.",
                        )}
                      </p>
                    ) : fileTab === "files" ? (
                      <p>
                        {t(
                          "Os documentos são consultados na fila Verificações, por revisores autorizados.",
                          "Documents are reviewed in the Verification queue by authorized reviewers.",
                        )}
                      </p>
                    ) : (
                      <p>
                        {t(
                          "Sem registos disponíveis nesta área. Sessões e movimentos financeiros reais aguardam integração.",
                          "No available records in this area. Real sessions and financial movements await integration.",
                        )}
                      </p>
                    )}
                  </section>
                  <h3>
                    {pendingBan
                      ? t("Segunda aprovação de banimento", "Second ban approval")
                      : t("Tomar medida", "Take action")}
                  </h3>
                  <select
                    aria-label={t("Medida administrativa", "Administrative measure")}
                    value={action}
                    disabled={Boolean(pendingBan)}
                    onChange={(e) => setAction(e.target.value as MeasureAction)}
                  >
                    {Object.entries(MEASURE_LABELS[lang]).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {action === "suspend" && (
                    <Input
                      aria-label={t("Suspender até", "Suspend until")}
                      type="datetime-local"
                      value={until}
                      onChange={(e) => setUntil(e.target.value)}
                    />
                  )}
                  <Textarea
                    aria-label={t("Motivo da medida", "Measure reason")}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder={t(
                      "Motivo obrigatório (mínimo 5 caracteres)",
                      "Required reason (minimum 5 characters)",
                    )}
                  />
                  <p>
                    {t(
                      "Compras já pagas permanecem preservadas para conclusão ou resolução. Um banimento definitivo exige dois administradores diferentes.",
                      "Already-paid purchases remain preserved for completion or resolution. A permanent ban requires two different administrators.",
                    )}
                  </p>
                  <Button
                    disabled={
                      reason.trim().length < 5 || text(selected, "id") === (demo ? actor : userId)
                    }
                    onClick={() => setConfirm(true)}
                  >
                    {t("Rever e confirmar medida", "Review and confirm measure")}
                  </Button>
                </>
              )}
              {area === "verification" && (
                <>
                  <p>
                    {statusLabel(text(selected, "status"), lang)} ·{" "}
                    {t("SIMULADO · IA não integrada", "SIMULATED · AI not connected")}
                  </p>
                  <div className="verification-previews">
                    {preview.length ? (
                      preview.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt={`${t("Documento privado", "Private document")} ${i + 1}`}
                          width={300}
                          height={200}
                        />
                      ))
                    ) : (
                      <p>
                        {t(
                          "Exemplo fictício sem documentos reais.",
                          "Fictional example with no real documents.",
                        )}
                      </p>
                    )}
                  </div>
                  <p>
                    {text(selected, "document_number")} · {text(selected, "birth_date")} ·{" "}
                    {text(selected, "expiry_date")}
                  </p>
                  <Textarea
                    aria-label={t("Motivo da revisão", "Review reason")}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                  <div className="form-footer-actions">
                    <Button
                      disabled={
                        reason.trim().length < 5 ||
                        review.isPending ||
                        !["pending", "manual_review"].includes(text(selected, "status"))
                      }
                      onClick={() => review.mutate("approved_demo")}
                    >
                      {t("Aprovar em demonstração", "Approve in demo")}
                    </Button>
                    <Button
                      variant="outline"
                      disabled={
                        reason.trim().length < 5 ||
                        review.isPending ||
                        !["pending", "manual_review"].includes(text(selected, "status"))
                      }
                      onClick={() => review.mutate("rejected")}
                    >
                      {t("Rejeitar com motivo", "Reject with reason")}
                    </Button>
                  </div>
                  <p>
                    {t(
                      "A aprovação aqui não altera identidade nem acessos de contas reais.",
                      "Approval here does not change real-account identity or access.",
                    )}
                  </p>
                </>
              )}
              {area === "listings" && (
                <>
                  <p>
                    {text(selected, "category")} ·{" "}
                    {text(selected, "passport_code") || t("Sem Passaporte", "No passport")} ·{" "}
                    {statusLabel(text(selected, "status"), lang)}
                  </p>
                  <Textarea
                    aria-label={t("Motivo da moderação", "Moderation reason")}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                  <div className="form-footer-actions">
                    {[
                      ["active", t("Aprovar anúncio", "Approve listing")],
                      ["paused", t("Pausar", "Pause")],
                      ["removed", t("Remover", "Remove")],
                    ].map(([s, l]) => (
                      <Button
                        key={s}
                        variant="outline"
                        disabled={reason.trim().length < 5 || moderate.isPending}
                        onClick={() => moderate.mutate(s ?? "pending")}
                      >
                        {l}
                      </Button>
                    ))}
                  </div>
                </>
              )}
              {area === "support" && (
                <>
                  <p>{text(selected, "description")}</p>
                  <p>{text(selected, "response")}</p>
                  <Textarea
                    aria-label={t("Resposta do apoio", "Support reply")}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                  <Button
                    disabled={reason.trim().length < 5 || answer.isPending}
                    onClick={() => answer.mutate()}
                  >
                    {t("Responder", "Reply")}
                  </Button>
                </>
              )}
              {area === "reports" && (
                <>
                  <p>{text(selected, "reason")}</p>
                  <p>{text(selected, "description")}</p>
                  <p>
                    {t(
                      "Consulta as provas antes de decidir. Nenhuma denúncia implica culpa confirmada.",
                      "Review evidence before deciding. A report does not establish guilt.",
                    )}
                  </p>
                </>
              )}
              {area === "finance" && (
                <>
                  <p>
                    {currency(numeric(selected, "product_price_kz"))} · {text(selected, "status")}
                  </p>
                  <p>
                    {t(
                      "Pagamento real e libertação aguardam prestador autorizado.",
                      "Real payments and releases await an authorized provider.",
                    )}
                  </p>
                </>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t("Confirmar medida administrativa", "Confirm administrative action")}
            </DialogTitle>
            <DialogDescription>
              {MEASURE_LABELS[lang][action]} · {selected && text(selected, "full_name")} · {reason}
            </DialogDescription>
          </DialogHeader>
          <p>
            {action === "ban" && !pendingBan
              ? t(
                  "Será guardada uma proposta, sem banir até à segunda aprovação.",
                  "A proposal will be saved; no ban takes effect before second approval.",
                )
              : t(
                  "A alteração só será confirmada depois de guardada.",
                  "The action is only confirmed once saved.",
                )}
          </p>
          <div className="form-footer-actions">
            <Button variant="outline" onClick={() => setConfirm(false)}>
              {t("Cancelar", "Cancel")}
            </Button>
            <Button disabled={commit.isPending} onClick={() => commit.mutate()}>
              {commit.isPending ? <LoaderCircle className="animate-spin" /> : null}
              {t("Confirmar", "Confirm")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
