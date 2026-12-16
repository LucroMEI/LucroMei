"use client";

export type LeadKind = "cadastro" | "primeiro_comprovante";
export type CadastroMethod = "email" | "google";
export type CadastroErroOrigem = "validacao" | "servidor";

function gtag(...args: unknown[]) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag(...args);
  }
}

type QueuedEvent = { name: string; params: Record<string, string> };

const funnelQueue: QueuedEvent[] = [];
let flushAttempts = 0;
let flushTimer: number | undefined;

function slugParam(value: string, fallback: string): string {
  const clean = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
  return clean || fallback;
}

/**
 * Eventos do funil de /cadastro. Se o gtag ainda não carregou, fica na fila.
 * O `sign_up` não passa por aqui: continua no `trackLead`, do jeito que o
 * GA4 e o Google Ads já usam.
 */
function sendFunnelEvent(
  name: string,
  params?: Record<string, string | undefined>,
  beacon = false
) {
  const payload: Record<string, string> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (typeof value === "string" && value.length > 0) {
        payload[key] = value.slice(0, 100);
      }
    }
  }
  if (beacon) payload.transport_type = "beacon";
  funnelQueue.push({ name, params: payload });
  flushAttempts = 0;
  flushFunnelEvents();
}

function flushFunnelEvents() {
  if (typeof window === "undefined") return;
  if (flushTimer != null) {
    window.clearTimeout(flushTimer);
    flushTimer = undefined;
  }
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag !== "function") {
    if (funnelQueue.length === 0 || flushAttempts >= 25) return;
    flushAttempts += 1;
    flushTimer = window.setTimeout(flushFunnelEvents, 400);
    return;
  }
  flushAttempts = 0;
  const batch = funnelQueue.splice(0, funnelQueue.length);
  for (const item of batch) {
    try {
      w.gtag("event", item.name, item.params);
    } catch {
      /* ignore */
    }
  }
}

/** Primeira digitação no formulário de /cadastro. Não dispara no login. */
export function trackCadastroComecou(campo: "email" | "senha"): void {
  sendFunnelEvent("cadastro_comecou", { campo });
}

/** Clique em Continuar com Google no /cadastro, antes do redirect. */
export function trackCadastroGoogleClique(): void {
  sendFunnelEvent("cadastro_google_clique", undefined, true);
}

/** Tipo curto da validação nativa do navegador (sem texto livre nem e-mail). */
export function fieldErrorType(input: {
  name?: string | null;
  id?: string | null;
  validity: {
    valid: boolean;
    valueMissing: boolean;
    typeMismatch: boolean;
    tooShort: boolean;
    tooLong: boolean;
  };
}): string | null {
  if (input.validity.valid) return null;
  const key = `${input.name ?? ""} ${input.id ?? ""}`.toLowerCase();
  const v = input.validity;
  if (key.includes("password") || key.includes("senha")) {
    if (v.valueMissing) return "senha_vazia";
    if (v.tooShort || v.tooLong) return "senha_curta";
    return "senha_invalida";
  }
  if (key.includes("email")) {
    if (v.valueMissing) return "email_vazio";
    return "email_invalido_form";
  }
  if (v.valueMissing) return "campo_vazio";
  return "campo_invalido";
}

/** Marca o lead no Analytics e avisa o e-mail da Sandra. Espera até 2s o aviso. */
export function trackLead(
  kind: LeadKind,
  accessToken?: string,
  method: CadastroMethod = "email"
): Promise<void> {
  try {
    if (kind === "cadastro") {
      gtag("event", "sign_up", { method });
    } else {
      gtag("event", "primeiro_comprovante");
    }
  } catch {
    /* ignore */
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const notify = fetch("/api/leads/notify", {
    method: "POST",
    headers,
    body: JSON.stringify({ kind }),
    keepalive: true,
  }).then(() => undefined, () => undefined);

  return Promise.race([
    notify,
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2000);
    }),
  ]);
}

/**
 * Erro no cadastro → GA4 `cadastro_erro`.
 * `error_type` é um slug curto e nunca vazio (sem e-mail, nome ou mensagem).
 * `erro_origem` separa a validação do navegador do erro do servidor.
 */
export function trackCadastroErro(
  errorType: string,
  method: CadastroMethod = "email",
  origem: CadastroErroOrigem = "servidor"
): void {
  sendFunnelEvent("cadastro_erro", {
    error_type: slugParam(errorType, "outro"),
    method,
    erro_origem: origem,
  });
}
