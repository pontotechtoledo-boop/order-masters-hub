import { z } from "zod";

export function createRawReminder(to: string, subject: string, text: string, html: string, unsubscribeUrl: string): string {
  z.string().email().max(254).regex(/^[^\r\n]+$/).parse(to);
  z.string().max(200).regex(/^[^\r\n]+$/).parse(subject);
  const boundary = crypto.randomUUID();
  const raw = [
    `To: ${to}`,
    `Subject: =?UTF-8?B?${Buffer.from(subject).toString("base64")}?=`,
    `List-Unsubscribe: <${unsubscribeUrl}>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "", `--${boundary}`, "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64", "", Buffer.from(text).toString("base64"),
    `--${boundary}`, "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64", "", Buffer.from(html).toString("base64"),
    `--${boundary}--`, "",
  ].join("\r\n");
  return Buffer.from(raw).toString("base64url");
}

export class ReminderDeliveryError extends Error {
  constructor(message: string, readonly rejected: boolean) { super(message); }
}

export async function sendGmailReminder(input: { to: string; subject: string; text: string; html: string; unsubscribeUrl: string }) {
  const key = process.env["GOOGLE_MAIL_API_KEY"];
  const lovableKey = process.env["LOVABLE_API_KEY"];
  if (!key || !lovableKey) throw new ReminderDeliveryError("Conecte o Gmail antes de enviar lembretes.", true);
  const raw = createRawReminder(input.to, input.subject, input.text, input.html, input.unsubscribeUrl);
  let response: Response;
  try {
    response = await fetch("https://connector-gateway.lovable.dev/google_mail/gmail/v1/users/me/messages/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ raw }),
      signal: AbortSignal.timeout(15000),
    });
  } catch { throw new ReminderDeliveryError("Não foi possível confirmar o envio. Confira o Gmail antes de tentar novamente.", false); }
  if (!response.ok) {
    const detail = await response.text();
    console.error("Gmail reminder rejected", response.status, detail);
    throw new ReminderDeliveryError("O Gmail não confirmou o envio. Confira a conexão e os limites da conta.", response.status >= 400 && response.status < 500);
  }
  const body = await response.json() as { id?: string };
  if (!body.id) throw new ReminderDeliveryError("Envio sem confirmação do Gmail; não será repetido automaticamente.", false);
  return { messageId: body.id };
}