// Envio dos lembretes de compra pelo Brevo, através do gateway de conectores.
// Servidor apenas: lê a chave do sistema e a chave da conexão Brevo.

const GATEWAY_URL = "https://connector-gateway.lovable.dev/brevo";

export interface BrevoSender {
  name: string;
  email: string;
}

function credentials() {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const brevoKey = process.env["BREVO_API_KEY"];
  if (!lovableKey) throw new Error("O sistema ainda não tem a chave de acesso às integrações.");
  if (!brevoKey) throw new Error("Conecte uma conta do Brevo ao sistema para enviar lembretes.");
  return { lovableKey, brevoKey };
}

async function callGateway(path: string, init: RequestInit): Promise<any> {
  const { lovableKey, brevoKey } = credentials();
  const response = await fetch(`${GATEWAY_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": brevoKey,
      ...(init.headers ?? {}),
    },
  });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`O Brevo respondeu ${response.status}: ${body || "sem detalhes"}`);
  }
  return response.json().catch(() => ({}));
}

let cachedSender: BrevoSender | null = null;

// Descobre qual e-mail de envio já está verificado na conta do Brevo,
// para não exigir configuração extra depois de conectar a conta.
export async function resolveBrevoSender(): Promise<BrevoSender> {
  if (cachedSender) return cachedSender;
  const body = await callGateway("/senders", { method: "GET" });
  const senders: any[] = Array.isArray(body?.data) ? body.data : [];
  const withEmail = senders.filter((sender) => typeof sender?.email === "string" && sender.email);
  const chosen = withEmail.find((sender) => sender.status === "verified") ?? withEmail[0];
  if (!chosen) throw new Error("Nenhum e-mail de envio verificado no Brevo. Verifique um remetente na sua conta do Brevo.");
  cachedSender = {
    name: typeof chosen.name === "string" && chosen.name ? chosen.name : "Service Pro OS",
    email: chosen.email,
  };
  return cachedSender;
}

export async function sendBrevoEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  const sender = await resolveBrevoSender();
  const body = await callGateway("/smtp/email", {
    method: "POST",
    body: JSON.stringify({ sender, to: [{ email: to }], subject, htmlContent: html }),
  });
  return {
    messageId: typeof body?.messageId === "string" ? body.messageId : null,
    sender: sender.email,
  };
}
