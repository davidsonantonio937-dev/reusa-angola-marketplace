import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ShieldCheck, Camera, Check, LoaderCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useWorkspace } from "./workspace-context";
import { smsCheck, verificationDataError, statusLabel } from "@/lib/reusa-administration";
import { toast } from "sonner";
type Lang = "pt" | "en";
type Draft = {
  step: number;
  consent: boolean;
  phone: string;
  name: string;
  number: string;
  birth: string;
  expiry: string;
  front: string;
  back: string;
  selfie: string;
};
const initial: Draft = {
  step: 0,
  consent: false,
  phone: "",
  name: "",
  number: "",
  birth: "",
  expiry: "",
  front: "",
  back: "",
  selfie: "",
};
const parseDraft = (raw: unknown): Draft => {
  const result = { ...initial };
  if (raw && typeof raw === "object") {
    const r = raw as Record<string, unknown>;
    for (const key of [
      "phone",
      "name",
      "number",
      "birth",
      "expiry",
      "front",
      "back",
      "selfie",
    ] as const)
      if (typeof r[key] === "string") result[key] = r[key];
    result.step = typeof r["step"] === "number" ? Math.max(0, Math.min(5, r["step"])) : 0;
    result.consent = r["consent"] === true;
  }
  return result;
};
export function IdentityFlow({
  lang,
  demo,
  userId,
  phone,
  name,
  onBack,
}: {
  lang: Lang;
  demo: boolean;
  userId: string;
  phone: string;
  name: string;
  onBack: () => void;
}) {
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const { workspace, setWorkspace } = useWorkspace();
  const cache = useQueryClient();
  const [draft, setDraft] = React.useState<Draft>({ ...initial, phone, name });
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [issued, setIssued] = React.useState<number | null>(null);
  const [smsExpected, setSmsExpected] = React.useState("");
  const [code, setCode] = React.useState("");
  const [attempts, setAttempts] = React.useState(0);
  const [phoneConfirmed, setPhoneConfirmed] = React.useState(false);
  const [remaining, setRemaining] = React.useState(0);
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  const info = useQuery({
    queryKey: ["identity-info", userId],
    enabled: !demo && Boolean(userId),
    queryFn: async () => {
      const [profile, d, r] = await Promise.all([
        supabase
          .from("profiles")
          .select("phone,full_name,identity_verified")
          .eq("id", userId)
          .single(),
        supabase.from("verification_drafts").select("payload").eq("user_id", userId).maybeSingle(),
        supabase
          .from("verification_submissions")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(1),
      ]);
      if (profile.error || d.error || r.error) throw new Error("load");
      return { profile: profile.data, draft: d.data?.payload, submission: r.data?.[0] };
    },
  });
  const [showStatus, setShowStatus] = React.useState(false);
  React.useEffect(() => {
    if (info.data) {
      setDraft({
        ...parseDraft(info.data.draft),
        phone: info.data.profile.phone,
        name: info.data.profile.full_name,
      });
      setShowStatus(Boolean(info.data.submission && info.data.submission.status !== "rejected"));
    }
  }, [info.data]);
  const demoRecord = workspace.verifications.find((r) => r.userId === userId);
  const submission = demo ? demoRecord : info.data?.submission;
  React.useEffect(() => {
    if (demo && demoRecord && demoRecord.status !== "rejected") setShowStatus(true);
  }, [demo, demoRecord?.status]);
  React.useEffect(() => {
    if (issued === null) return;
    const timer = window.setInterval(
      () => setRemaining(Math.max(0, 60 - Math.floor((Date.now() - issued) / 1000))),
      1000,
    );
    setRemaining(60);
    return () => window.clearInterval(timer);
  }, [issued]);
  React.useEffect(() => {
    if (video.current && stream) video.current.srcObject = stream;
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [stream]);
  const save = useMutation({
    mutationFn: async (next: Draft) => {
      if (demo) return;
      const { error } = await supabase
        .from("verification_drafts")
        .upsert({ user_id: userId, payload: next, updated_at: new Date().toISOString() });
      if (error) throw new Error("save");
    },
  });
  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setError("");
  }
  async function move(next: number) {
    setError("");
    setBusy(true);
    try {
      const d = { ...draft, step: next };
      await save.mutateAsync(d);
      setDraft(d);
    } catch {
      setError(
        t(
          "Não foi possível guardar o progresso. Tenta novamente.",
          "Could not save progress. Try again.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  async function upload(key: "front" | "back" | "selfie", file: File) {
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setError(
        t(
          "Escolhe uma imagem JPG, PNG ou WEBP até 10 MB.",
          "Choose a JPG, PNG or WEBP image up to 10 MB.",
        ),
      );
      return;
    }
    setBusy(true);
    setError("");
    try {
      let path = "";
      if (demo) {
        path = await new Promise<string>((resolve, reject) => {
          const r = new FileReader();
          r.onload = () => resolve(String(r.result));
          r.onerror = () => reject(new Error("file"));
          r.readAsDataURL(file);
        });
      } else {
        path = `${userId}/${crypto.randomUUID()}-${key}.${file.type === "image/png" ? "png" : "jpg"}`;
        const { error } = await supabase.storage
          .from("account-verification-private")
          .upload(path, file, { contentType: file.type });
        if (error) throw new Error("upload");
      }
      const next = { ...draft, [key]: path };
      await save.mutateAsync(next);
      setDraft(next);
    } catch {
      setError(
        t(
          "Não conseguimos guardar este ficheiro. Tenta de novo.",
          "Could not save this file. Try again.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  async function startCamera() {
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      setStream(s);
    } catch {
      setError(
        t(
          "A câmara não foi autorizada. Ativa a permissão da câmara nas definições do navegador e tenta novamente.",
          "Camera permission was denied. Enable camera access in your browser settings and try again.",
        ),
      );
    }
  }
  async function capture() {
    const v = video.current;
    if (!v || !v.videoWidth) {
      setError(t("Aguarda a imagem da câmara.", "Wait for the camera image."));
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d")?.drawImage(v, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    if (blob) await upload("selfie", new File([blob], "selfie.jpg", { type: "image/jpeg" }));
    setStream(null);
  }
  async function next() {
    const s = draft.step;
    if (s === 0 && !draft.consent) {
      setError(t("Aceita o consentimento para continuar.", "Accept consent to continue."));
      return;
    }
    if (s === 1 && !phoneConfirmed) {
      setError(t("Confirma o código SMS simulado.", "Confirm the simulated SMS code."));
      return;
    }
    if (s === 2 && !draft.front) {
      setError(t("Envia a frente do documento.", "Upload the document front."));
      return;
    }
    if (s === 3) {
      const e = verificationDataError(
        { ...draft, front: true, back: Boolean(draft.back), selfie: true },
        new Date(),
      );
      if (e) {
        setError(
          e === "age"
            ? t("É necessário ter pelo menos 18 anos.", "You must be at least 18.")
            : e === "expiry"
              ? t("O documento está fora da validade.", "The document is expired.")
              : t(
                  "Completa o verso e todos os dados do documento.",
                  "Complete the document back and all document details.",
                ),
        );
        return;
      }
    }
    if (s === 4 && !draft.selfie) {
      setError(t("Tira a fotografia com o documento.", "Take the photo with your document."));
      return;
    }
    await move(s + 1);
  }
  const submit = useMutation({
    mutationFn: async () => {
      const issue = verificationDataError(
        {
          ...draft,
          front: Boolean(draft.front),
          back: Boolean(draft.back),
          selfie: Boolean(draft.selfie),
        },
        new Date(),
      );
      if (issue) throw new Error("incomplete");
      if (demo) {
        if (
          workspace.verifications.some(
            (r) =>
              r.userId !== userId &&
              r.number.trim().toUpperCase() === draft.number.trim().toUpperCase() &&
              r.status !== "rejected",
          )
        )
          throw new Error("duplicate");
        setWorkspace((w) => ({
          ...w,
          verifications: [
            {
              id: `DEMO-VER-${crypto.randomUUID().slice(0, 8)}`,
              userId,
              name: draft.name,
              phone: draft.phone,
              number: draft.number,
              birth: draft.birth,
              expiry: draft.expiry,
              front: draft.front,
              back: draft.back,
              selfie: draft.selfie,
              status: "manual_review",
              reason: "",
            },
            ...w.verifications.filter((r) => r.userId !== userId),
          ],
        }));
        return;
      }
      const { error } = await supabase
        .from("verification_submissions")
        .insert({
          user_id: userId,
          consent: draft.consent,
          phone: draft.phone,
          full_name: draft.name,
          document_number: draft.number,
          birth_date: draft.birth,
          expiry_date: draft.expiry,
          front_path: draft.front,
          back_path: draft.back,
          selfie_path: draft.selfie,
          status: "manual_review",
          simulation: true,
        });
      if (error) throw new Error("save");
    },
    onSuccess: () => {
      setShowStatus(true);
      void cache.invalidateQueries({ queryKey: ["identity-info", userId] });
      toast.success(t("Pedido enviado para revisão privada.", "Request sent for private review."));
    },
    onError: () =>
      setError(
        t(
          "Não foi possível submeter. Confirma os dados; um documento duplicado exige revisão. O progresso está guardado.",
          "Could not submit. Check details; a duplicate document requires review. Progress is saved.",
        ),
      ),
  });
  const labels =
    lang === "pt"
      ? [
          "Consentimento",
          "Telefone",
          "BI — frente",
          "BI — verso e dados",
          "Foto com o BI",
          "Rever e finalizar",
        ]
      : [
          "Consent",
          "Phone",
          "ID — front",
          "ID — back and details",
          "Photo with ID",
          "Review and finish",
        ];
  if (info.isError)
    return (
      <main className="page-shell form-page">
        <p role="alert">
          {t("Não foi possível carregar a verificação.", "Could not load verification.")}
        </p>
        <Button onClick={() => info.refetch()}>{t("Tentar de novo", "Try again")}</Button>
        <Button variant="outline" onClick={onBack}>
          {t("Voltar", "Back")}
        </Button>
      </main>
    );
  return (
    <main className="page-shell form-page">
      <Button variant="ghost" onClick={onBack}>
        <ArrowLeft size={16} />
        {t("Voltar", "Back")}
      </Button>
      <div className="form-page-heading">
        <div className="eyebrow">REUSA AO · {t("CONFIANÇA", "TRUST")}</div>
        <h1>{t("Verificação de identidade", "Identity verification")}</h1>
        <p>
          {t(
            "Um passo de cada vez. O progresso fica guardado na tua conta.",
            "One step at a time. Progress is saved to your account.",
          )}
        </p>
      </div>
      <section className="content-form identity-flow">
        <p className="privacy-callout">
          <ShieldCheck size={20} />
          {t(
            "SMS e análise de identidade: SIMULADO. Usa apenas documentos fictícios. A revisão de demonstração não aprova uma identidade real; compras e anúncios reais aguardam verificação autorizada.",
            "SMS and identity analysis: SIMULATED. Use fictional documents only. Demo review does not approve a real identity; real purchases and listings await authorized verification.",
          )}
        </p>
        {info.isPending && !demo ? (
          <p role="status">
            <LoaderCircle className="animate-spin" />
            {t("A carregar…", "Loading…")}
          </p>
        ) : showStatus && submission ? (
          <div role="status">
            <h2>{statusLabel(submission.status, lang)}</h2>
            <p>
              {submission.reason ||
                t(
                  "O pedido foi recebido e aguarda um revisor autorizado.",
                  "Your request was received and awaits an authorized reviewer.",
                )}
            </p>
            <p>
              {t("Número do pedido", "Request number")}: {submission.id}
            </p>
            <p>
              {t(
                "Nenhuma identidade real é aprovada por esta simulação.",
                "This simulation does not approve real identities.",
              )}
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setShowStatus(false);
                setDraft((d) => ({ ...d, step: 0 }));
              }}
              disabled={submission.status !== "rejected"}
            >
              {t("Tentar de novo", "Try again")}
            </Button>
          </div>
        ) : (
          <>
            <h2>
              {draft.step + 1}/6 · {labels[draft.step]}
            </h2>
            <Progress value={((draft.step + 1) / 6) * 100} />
            {draft.step === 0 && (
              <>
                <p>
                  {t(
                    "Precisamos de telefone, frente e verso do BI e fotografia ao vivo com o BI. Idade mínima: 18 anos. Na versão integrada, os dados servem para comparar a identidade e evitar contas duplicadas.",
                    "We need a phone, ID front and back and a live photo with ID. Minimum age: 18. In the integrated version, data is used to compare identity and prevent duplicate accounts.",
                  )}
                </p>
                <label className="terms-label">
                  <Checkbox
                    checked={draft.consent}
                    onCheckedChange={(v) => update("consent", v === true)}
                  />
                  {t(
                    "Aceito o tratamento confidencial e compreendo que este teste usa documentos fictícios.",
                    "I consent to confidential processing and understand this test uses fictional documents.",
                  )}
                </label>
              </>
            )}
            {draft.step === 1 && (
              <>
                <p>
                  {draft.phone
                    ? `${draft.phone.slice(0, 3)} *** ${draft.phone.slice(-3)}`
                    : t("Completa o telefone do teu perfil.", "Complete your profile phone.")}
                </p>
                <label>
                  {t("Alterar número (simulado)", "Change number (simulated)")}
                  <Input
                    aria-label={t("Telefone de verificação", "Verification phone")}
                    value={draft.phone}
                    inputMode="tel"
                    maxLength={9}
                    onChange={(e) => {
                      update("phone", e.target.value.replace(/\D/g, "").slice(0, 9));
                      setPhoneConfirmed(false);
                    }}
                  />
                </label>
                <Button
                  disabled={!/^9\d{8}$/.test(draft.phone) || remaining > 0}
                  onClick={() => {
                    const c = String(Math.floor(100000 + Math.random() * 900000));
                    setSmsExpected(c);
                    setIssued(Date.now());
                    setCode("");
                    setAttempts(0);
                    setPhoneConfirmed(false);
                  }}
                >
                  {issued === null
                    ? t("Enviar código simulado", "Send simulated code")
                    : remaining > 0
                      ? `${t("Reenviar em", "Resend in")} ${remaining}s`
                      : t("Reenviar código", "Resend code")}
                </Button>
                {issued !== null && (
                  <p role="status">
                    SMS {t("simulado", "simulation")}: {smsExpected} ·{" "}
                    {t("válido 5 minutos; 3 tentativas", "valid 5 minutes; 3 attempts")}
                  </p>
                )}
                <Input
                  aria-label={t("Código SMS simulado", "Simulated SMS code")}
                  inputMode="numeric"
                  value={code}
                  maxLength={6}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
                <Button
                  variant="outline"
                  disabled={issued === null || attempts >= 3 || phoneConfirmed}
                  onClick={() => {
                    const result = smsCheck(code, smsExpected, issued ?? 0, attempts, Date.now());
                    if (result === "confirmed") {
                      setPhoneConfirmed(true);
                      setError("");
                    } else {
                      setAttempts((n) => n + 1);
                      setError(
                        result === "expired"
                          ? t(
                              "Código expirado. Reenvia após o contador.",
                              "Code expired. Resend after the countdown.",
                            )
                          : t(
                              `Código incorreto. Tentativas restantes: ${Math.max(0, 2 - attempts)}.`,
                              `Incorrect code. Attempts left: ${Math.max(0, 2 - attempts)}.`,
                            ),
                      );
                    }
                  }}
                >
                  {t("Confirmar telefone", "Confirm phone")}
                </Button>
                {phoneConfirmed && (
                  <p role="status">
                    <Check size={16} />
                    {t("Telefone confirmado em demonstração", "Phone confirmed in demo")}
                  </p>
                )}
              </>
            )}
            {(draft.step === 2 || draft.step === 3) && (
              <>
                <label className="upload-dropzone">
                  <strong>{labels[draft.step]}</strong>
                  <span>
                    {t(
                      "Imagem nítida, sem reflexos. Usa um documento fictício.",
                      "Clear image, no glare. Use a fictional document.",
                    )}
                  </span>
                  <input
                    aria-label={
                      draft.step === 2
                        ? t("BI — frente", "ID — front")
                        : t("BI — verso", "ID — back")
                    }
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={busy}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void upload(draft.step === 2 ? "front" : "back", file);
                    }}
                  />
                  {(draft.step === 2 ? draft.front : draft.back) && (
                    <span role="status">
                      {t(
                        "Ficheiro guardado · Análise inconclusiva (simulada)",
                        "File saved · Inconclusive analysis (simulated)",
                      )}
                    </span>
                  )}
                </label>
                {draft.step === 3 && (
                  <div className="verification-fields">
                    <label>
                      {t("Nome completo *", "Full name *")}
                      <Input
                        aria-label={t("Nome completo do documento", "Document full name")}
                        value={draft.name}
                        onChange={(e) => update("name", e.target.value)}
                      />
                    </label>
                    <label>
                      {t("Número do BI *", "ID number *")}
                      <Input
                        aria-label={t("Número do BI", "ID number")}
                        value={draft.number}
                        onChange={(e) => update("number", e.target.value)}
                      />
                    </label>
                    <label>
                      {t("Data de nascimento *", "Birth date *")}
                      <Input
                        aria-label={t("Data de nascimento", "Birth date")}
                        type="date"
                        value={draft.birth}
                        onChange={(e) => update("birth", e.target.value)}
                      />
                    </label>
                    <label>
                      {t("Validade *", "Expiry date *")}
                      <Input
                        aria-label={t("Validade do documento", "Document expiry date")}
                        type="date"
                        value={draft.expiry}
                        onChange={(e) => update("expiry", e.target.value)}
                      />
                    </label>
                    <p>
                      {t(
                        "Leitura automática não integrada. Confirma estes dados manualmente.",
                        "Automatic reading is not integrated. Confirm these details manually.",
                      )}
                    </p>
                  </div>
                )}
              </>
            )}
            {draft.step === 4 && (
              <>
                <p>
                  {t(
                    "A câmara serve apenas para tirar a fotografia deste passo. Segura o documento fictício ao lado do rosto.",
                    "Camera access is only used for this photo. Hold the fictional document beside your face.",
                  )}
                </p>
                {stream ? (
                  <>
                    <video ref={video} autoPlay muted playsInline className="identity-camera" />
                    <Button onClick={capture} disabled={busy}>
                      {t("Tirar fotografia", "Take photo")}
                    </Button>
                  </>
                ) : (
                  <Button onClick={startCamera}>
                    <Camera size={18} />
                    {draft.selfie
                      ? t("Repetir fotografia", "Retake photo")
                      : t("Abrir câmara", "Open camera")}
                  </Button>
                )}
                {draft.selfie && (
                  <p role="status">
                    {t(
                      "Fotografia guardada · Comparação facial não integrada",
                      "Photo saved · Face comparison not integrated",
                    )}
                  </p>
                )}
              </>
            )}
            {draft.step === 5 && (
              <>
                <h3>{t("Confirma antes de enviar", "Confirm before submitting")}</h3>
                {[
                  t("Telefone confirmado em demonstração", "Phone confirmed in demo"),
                  t("BI frente guardado", "ID front saved"),
                  t("BI verso guardado", "ID back saved"),
                  draft.name,
                  `${draft.number} · ${draft.birth} · ${draft.expiry}`,
                  t("Fotografia com documento guardada", "Photo with ID saved"),
                ].map((text, i) => (
                  <p key={i}>
                    <Check size={16} />
                    {text}
                  </p>
                ))}
                <p>
                  {t(
                    "O pedido chega à fila privada de Verificações da administração. A análise por IA continua pendente.",
                    "The request goes to the administration’s private Verification queue. AI analysis is still pending.",
                  )}
                </p>
              </>
            )}
            {error && (
              <p role="alert" className="inline-error">
                {error}
              </p>
            )}
            <div className="form-footer-actions">
              {draft.step > 0 && (
                <Button variant="outline" disabled={busy} onClick={() => move(draft.step - 1)}>
                  {t("Anterior", "Previous")}
                </Button>
              )}
              {draft.step < 5 ? (
                <Button disabled={busy} onClick={next}>
                  {busy ? <LoaderCircle className="animate-spin" /> : null}
                  {t("Seguinte", "Next")}
                </Button>
              ) : (
                <Button disabled={submit.isPending || busy} onClick={() => submit.mutate()}>
                  {submit.isPending ? <LoaderCircle className="animate-spin" /> : null}
                  {t("Finalizar e enviar para análise", "Finish and submit for review")}
                </Button>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
