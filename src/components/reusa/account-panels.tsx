import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Bell, ShieldCheck, User, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { useWorkspace } from "./workspace-context";
import { statusLabel } from "@/lib/reusa-administration";
type Lang = "pt" | "en";
export function AccountPanel({
  lang,
  demo,
  userId,
  name,
  onVerify,
  onSupport,
  onSwitch,
  onSaved,
}: {
  lang: Lang;
  demo: boolean;
  userId: string;
  name: string;
  onVerify: () => void;
  onSupport: () => void;
  onSwitch: () => void;
  onSaved: (name: string) => void;
}) {
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const { workspace, setWorkspace } = useWorkspace();
  const cache = useQueryClient();
  const [displayName, setDisplayName] = React.useState(name);
  const [province, setProvince] = React.useState("");
  const [municipality, setMunicipality] = React.useState("");
  const info = useQuery({
    queryKey: ["account-profile", userId],
    enabled: !demo,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name,province,municipality,phone,identity_verified")
        .eq("id", userId)
        .single();
      if (error) throw new Error("load");
      return data;
    },
  });
  React.useEffect(() => {
    if (info.data) {
      setDisplayName(info.data.full_name);
      setProvince(info.data.province);
      setMunicipality(info.data.municipality);
    }
  }, [info.data]);
  const save = useMutation({
    mutationFn: async () => {
      if (displayName.trim().length < 3 || /@|https?:|\d{9}/i.test(displayName))
        throw new Error("name");
      if (demo)
        setWorkspace((w) => ({
          ...w,
          users: w.users.map((u) => (u.id === userId ? { ...u, name: displayName.trim() } : u)),
        }));
      else {
        const { error } = await supabase
          .from("profiles")
          .update({ full_name: displayName.trim(), province, municipality })
          .eq("id", userId);
        if (error) throw new Error("save");
      }
    },
    onSuccess: () => {
      onSaved(displayName.trim());
      toast.success(t("Perfil guardado.", "Profile saved."));
      void cache.invalidateQueries({ queryKey: ["account-profile"] });
    },
    onError: () =>
      toast.error(
        t(
          "Não foi possível guardar. Usa um nome sem contactos.",
          "Could not save. Use a name without contact details.",
        ),
      ),
  });
  return (
    <main className="page-shell form-page">
      <div className="form-page-heading">
        <div className="eyebrow">REUSA AO · {t("CONTA", "ACCOUNT")}</div>
        <h1>{t("Perfil e definições", "Profile and settings")}</h1>
      </div>
      <section className="content-form">
        <h2>
          <User size={20} />
          {t("Dados do perfil", "Profile details")}
        </h2>
        {info.isError && (
          <>
            <p role="alert">{t("Não foi possível carregar.", "Could not load.")}</p>
            <Button onClick={() => info.refetch()}>{t("Tentar de novo", "Try again")}</Button>
          </>
        )}
        <label>
          {t("Nome de apresentação *", "Display name *")}
          <Input
            aria-label={t("Nome de apresentação", "Display name")}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </label>
        <label>
          {t("Província", "Province")}
          <Input
            aria-label={t("Província do perfil", "Profile province")}
            value={province}
            onChange={(e) => setProvince(e.target.value)}
          />
        </label>
        <label>
          {t("Município", "Municipality")}
          <Input
            aria-label={t("Município do perfil", "Profile municipality")}
            value={municipality}
            onChange={(e) => setMunicipality(e.target.value)}
          />
        </label>
        <Button disabled={save.isPending} onClick={() => save.mutate()}>
          {t("Guardar perfil", "Save profile")}
        </Button>
        <h2>
          <ShieldCheck size={20} />
          {t("Identidade e acessos", "Identity and access")}
        </h2>
        <p>
          {demo
            ? workspace.users.find((u) => u.id === userId)?.verified
              ? t("Verificada em demonstração", "Verified in demo")
              : t("Não verificada em demonstração", "Not verified in demo")
            : info.data?.identity_verified
              ? t("Identidade aprovada", "Identity approved")
              : t(
                  "Identidade não aprovada; compras e publicação bloqueadas.",
                  "Identity not approved; purchases and publication blocked.",
                )}
        </p>
        <Button variant="outline" onClick={onVerify}>
          {t("Verificar a minha conta", "Verify my account")}
        </Button>
        <Button variant="outline" onClick={onSwitch}>
          {t("Alternar comprador / vendedor", "Switch buyer / seller")}
        </Button>
        <Button variant="outline" onClick={onSupport}>
          {t("Contactar o apoio / Contestar medida", "Contact support / Appeal measure")}
        </Button>
        <p className="privacy-callout">
          {t(
            "Telefone, email e documentos nunca aparecem no perfil público. Alteração de contactos, sessões, recebimento e eliminação da conta com SMS aguardam integração autorizada.",
            "Phone, email and documents never appear on public profiles. Contact changes, sessions, payout details and account deletion by SMS await authorized integration.",
          )}
        </p>
      </section>
    </main>
  );
}
export function SupportPanel({
  lang,
  demo,
  userId,
}: {
  lang: Lang;
  demo: boolean;
  userId: string;
}) {
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const { workspace, setWorkspace } = useWorkspace();
  const cache = useQueryClient();
  const [subject, setSubject] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [measure, setMeasure] = React.useState("");
  const [page, setPage] = React.useState(0);
  const records = useQuery({
    queryKey: ["support-own", userId, page],
    enabled: !demo,
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from("support_requests")
        .select("*", { count: "exact" })
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(page * 25, page * 25 + 24);
      if (error) throw new Error("load");
      return { rows: data, total: count ?? 0 };
    },
  });
  const measures = useQuery({
    queryKey: ["measures-own", userId],
    enabled: !demo,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("administrative_measures")
        .select("id,action,reason")
        .eq("target_id", userId)
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw new Error("load");
      return data;
    },
  });
  const save = useMutation({
    mutationFn: async () => {
      if (subject.trim().length < 3 || description.trim().length < 10) throw new Error("fields");
      if (demo) {
        const id = `DEMO-APO-${crypto.randomUUID().slice(0, 8)}`;
        setWorkspace((w) => ({
          ...w,
          support: [
            {
              id,
              userId,
              subject: subject.trim(),
              description: description.trim(),
              response: "",
              status: "open",
              measure: measure || null,
            },
            ...w.support,
          ],
        }));
        return id;
      }
      const { data, error } = await supabase
        .from("support_requests")
        .insert({
          user_id: userId,
          subject: subject.trim(),
          description: description.trim(),
          related_measure: measure || null,
        })
        .select("id")
        .single();
      if (error) throw new Error("save");
      return data.id;
    },
    onSuccess: (id) => {
      toast.success(t(`Pedido ${id} guardado.`, `Request ${id} saved.`));
      setSubject("");
      setDescription("");
      void cache.invalidateQueries({ queryKey: ["support-own"] });
    },
    onError: () =>
      toast.error(
        t(
          "Preenche assunto e descrição. Não foi possível guardar; tenta novamente.",
          "Complete subject and description. Could not save; try again.",
        ),
      ),
  });
  const rows = demo
    ? workspace.support
        .filter((r) => r.userId === userId)
        .map((r) => ({
          id: r.id,
          subject: r.subject,
          description: r.description,
          response: r.response,
          status: r.status,
        }))
    : (records.data?.rows ?? []);
  return (
    <main className="page-shell form-page">
      <div className="form-page-heading">
        <div className="eyebrow">REUSA AO · {t("APOIO", "SUPPORT")}</div>
        <h1>{t("Contactar o apoio", "Contact support")}</h1>
        <p>
          {t(
            "Pedidos e contestações chegam à administração. Uma contestação exige outro revisor.",
            "Requests and appeals reach administration. Appeals require a different reviewer.",
          )}
        </p>
      </div>
      <form
        className="content-form"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        <label>
          {t("Assunto *", "Subject *")}
          <Input
            aria-label={t("Assunto do pedido", "Request subject")}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </label>
        <label>
          {t("Descrição *", "Description *")}
          <Textarea
            aria-label={t("Descrição do pedido", "Request description")}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label>
          {t("Contestar uma medida", "Appeal an action")}
          <select
            aria-label={t("Medida a contestar", "Action to appeal")}
            value={measure}
            onChange={(e) => setMeasure(e.target.value)}
          >
            <option value="">{t("Sem medida associada", "No linked action")}</option>
            {(demo
              ? workspace.measures
                  .filter((m) => m.target === userId)
                  .map((m) => ({ id: m.id, action: m.action, reason: m.reason }))
              : (measures.data ?? [])
            ).map((m) => (
              <option value={m.id} key={m.id}>
                {m.action} · {m.reason}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" disabled={save.isPending}>
          {t("Enviar pedido", "Send request")}
        </Button>
      </form>
      <section className="trust-record">
        <h2>{t("Os meus pedidos", "My requests")}</h2>
        {rows.map((row) => (
          <article key={row.id} className="support-record">
            <strong>
              {row.subject} · {row.id}
            </strong>
            <p>{statusLabel(row.status, lang)}</p>
            <p>{row.description}</p>
            {row.response && (
              <p>
                <b>{t("Resposta", "Reply")}:</b> {row.response}
              </p>
            )}
          </article>
        ))}
        {rows.length === 0 && (
          <p>{t("Ainda não enviaste pedidos.", "You have not submitted any requests.")}</p>
        )}
        {records.isError && (
          <>
            <p role="alert">
              {t("Não foi possível carregar os pedidos.", "Could not load requests.")}
            </p>
            <Button onClick={() => records.refetch()}>{t("Tentar de novo", "Try again")}</Button>
          </>
        )}
        {!demo && (records.data?.total ?? 0) > 25 && (
          <div className="form-footer-actions">
            <Button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              {t("Anterior", "Previous")}
            </Button>
            <Button
              disabled={(page + 1) * 25 >= (records.data?.total ?? 0)}
              onClick={() => setPage((p) => p + 1)}
            >
              {t("Seguinte", "Next")}
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
export function AccountNotices({ lang, userId }: { lang: Lang; userId: string }) {
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const cache = useQueryClient();
  const [page, setPage] = React.useState(0);
  const records = useQuery({
    queryKey: ["notices-own", userId, page],
    queryFn: async () => {
      const { data, error, count } = await supabase
        .from("notifications")
        .select("*", { count: "exact" })
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .range(page * 25, page * 25 + 24);
      if (error) throw new Error("load");
      return { rows: data, total: count ?? 0 };
    },
  });
  React.useEffect(() => {
    const c = supabase
      .channel(`notices-${crypto.randomUUID()}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`,
        },
        () => {
          void cache.invalidateQueries({ queryKey: ["notices-own"] });
        },
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(c);
    };
  }, [userId, cache]);
  const mark = useMutation({
    mutationFn: async (id: string | null) => {
      let query = supabase.from("notifications").update({ is_read: true }).eq("user_id", userId);
      if (id) query = query.eq("id", id);
      const { error } = await query;
      if (error) throw new Error("save");
    },
    onSuccess: () => {
      void cache.invalidateQueries({ queryKey: ["notices-own"] });
    },
    onError: () =>
      toast.error(t("Não foi possível marcar. Tenta novamente.", "Could not mark. Try again.")),
  });
  return (
    <main className="page-shell interior-page">
      <div className="dashboard-intro">
        <h1>{t("Notificações", "Notifications")}</h1>
        <Button
          variant="outline"
          disabled={mark.isPending || !records.data?.rows.some((r) => !r.is_read)}
          onClick={() => mark.mutate(null)}
        >
          {t("Marcar todas", "Mark all read")}
        </Button>
      </div>
      {records.isPending && <p role="status">{t("A carregar…", "Loading…")}</p>}
      {records.isError && (
        <>
          <p role="alert">{t("Não foi possível carregar.", "Could not load.")}</p>
          <Button onClick={() => records.refetch()}>{t("Tentar de novo", "Try again")}</Button>
        </>
      )}
      {records.data?.rows.map((row) => (
        <article className={`notification-row${row.is_read ? " read" : ""}`} key={row.id}>
          <Bell size={18} />
          <div>
            <strong>{row.title}</strong>
            <p>{row.body}</p>
            <small>
              {new Date(row.created_at).toLocaleString(lang === "pt" ? "pt-AO" : "en-GB")}
            </small>
          </div>
          <Button
            variant="outline"
            disabled={row.is_read || mark.isPending}
            onClick={() => mark.mutate(row.id)}
          >
            {t("Marcar como lida", "Mark read")}
          </Button>
        </article>
      ))}
      {records.data?.rows.length === 0 && (
        <p>{t("Ainda não tens notificações.", "No notifications yet.")}</p>
      )}
      {(records.data?.total ?? 0) > 25 && (
        <div className="form-footer-actions">
          <Button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t("Anterior", "Previous")}
          </Button>
          <Button
            disabled={(page + 1) * 25 >= (records.data?.total ?? 0)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t("Seguinte", "Next")}
          </Button>
        </div>
      )}
    </main>
  );
}
