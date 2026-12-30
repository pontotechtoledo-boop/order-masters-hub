// Regras e conteúdo do lembrete de compra não concluída.
// Módulo puro: sem banco, sem rede, sem dependência de navegador.

export const REMINDER_SUBJECT = "Ficou alguma dúvida sobre o Service Pro OS?";
export const PURCHASE_PAGE_URL = "https://serviceproos.app/comprar";
export const MAX_REMINDERS_PER_SEND = 30;
export const REMINDER_DELAY_MS = 2 * 60 * 60 * 1000;
export const AUTOMATIC_REMINDERS_BATCH_SIZE = 10;

export function isReminderDue(createdAt: string, now = Date.now()): boolean {
  const started = Date.parse(createdAt);
  return Number.isFinite(started) && now - started >= REMINDER_DELAY_MS;
}

export interface PurchaseReminderRow {
  id: string;
  email: string;
  full_name: string;
  company_name: string;
  status: string;
  environment: string;
  paid_at: string | null;
  created_at: string;
  reminded_at: string | null;
}

const ELIGIBLE_STATUSES = new Set(["pending", "revoked"]);

// Só entra na lista quem abriu a compra no ambiente oficial, nunca pagou,
// ainda não recebeu o lembrete e não tem outra compra paga com o mesmo e-mail.
export function isReminderCandidate(
  row: PurchaseReminderRow,
  paidEmails: ReadonlySet<string> = new Set(),
): boolean {
  if (row.environment !== "live") return false;
  if (!ELIGIBLE_STATUSES.has(row.status)) return false;
  if (row.paid_at) return false;
  if (row.reminded_at) return false;
  if (paidEmails.has(row.email.trim().toLowerCase())) return false;
  return true;
}

export function reminderGreeting(fullName: string): string {
  const first = String(fullName ?? "").trim().split(/\s+/).filter(Boolean)[0] ?? "";
  return first ? `Olá, ${first}! Tudo bem?` : "Olá! Tudo bem?";
}

export function reminderPlainText(fullName: string, unsubscribeUrl?: string): string {
  return [
    reminderGreeting(fullName),
    "",
    "Vi que você iniciou o cadastro no Service Pro OS, mas o pagamento não chegou a ser concluído. Aconteceu algum erro na hora de finalizar ou ficou alguma dúvida sobre como funciona?",
    "",
    "Só para relembrar, o sistema é vitalício (pagamento único de R$ 37, sem mensalidade) e focado em organizar suas ordens de serviço — com foto do aparelho, geração de PDF e link de acompanhamento para enviar ao cliente pelo WhatsApp.",
    "",
    "Se quiser concluir agora por Pix ou cartão, é só acessar:",
    PURCHASE_PAGE_URL,
    "",
    "Qualquer dúvida, é só responder este e-mail que eu te ajudo por aqui!",
    "",
    "Abraço,",
    "PontoTech Toledo · Service Pro OS",
    "",
    unsubscribeUrl ? `Não quer receber lembretes? ${unsubscribeUrl}` : "(Se não tiver mais interesse ou não quiser receber novos contatos, é só responder este e-mail avisando.)",
  ].join("\n");
}

const escapeHtml = (value: string) =>
  String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

export function reminderHtml(fullName: string, unsubscribeUrl?: string): string {
  const greeting = escapeHtml(reminderGreeting(fullName));
  return `<!DOCTYPE html>
<html lang="pt-BR">
  <body style="margin:0;padding:0;background-color:#F7F9FC;font-family:Arial,Helvetica,sans-serif;color:#172338;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F7F9FC;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:12px;border:1px solid #DCE7F3;overflow:hidden;">
            <tr>
              <td style="background-color:#172338;padding:20px 28px;">
                <p style="margin:0;color:#ffffff;font-size:16px;font-weight:bold;letter-spacing:0.2px;">Service Pro OS</p>
                <p style="margin:4px 0 0;color:#DCE7F3;font-size:12px;">PontoTech Toledo</p>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">${greeting}</p>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Vi que você iniciou o cadastro no <b>Service Pro OS</b>, mas o pagamento não chegou a ser concluído. Aconteceu algum erro na hora de finalizar ou ficou alguma dúvida sobre como funciona?</p>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Só para relembrar, o sistema é <b>vitalício (pagamento único de R$ 37, sem mensalidade)</b> e focado em organizar suas <b>ordens de serviço</b> — com foto do aparelho, geração de PDF e link de acompanhamento para enviar ao cliente pelo WhatsApp.</p>
                <p style="margin:0 0 12px;font-size:15px;line-height:1.6;">Se quiser concluir agora por <b>Pix ou cartão</b>, é só acessar:</p>
                <p style="margin:0 0 24px;">
                  <a href="${PURCHASE_PAGE_URL}" style="display:inline-block;background-color:#1479C9;color:#ffffff;text-decoration:none;font-size:15px;font-weight:bold;padding:12px 22px;border-radius:8px;">Concluir minha compra</a>
                </p>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">Qualquer dúvida, é só responder este e-mail que eu te ajudo por aqui!</p>
                <p style="margin:0;font-size:15px;line-height:1.6;">Abraço,<br /><b>PontoTech Toledo · Service Pro OS</b></p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;border-top:1px solid #DCE7F3;">
                <p style="margin:0;font-size:12px;line-height:1.5;color:#5B6B85;">${unsubscribeUrl ? `<a href="${escapeHtml(unsubscribeUrl)}" style="color:#1479C9;">Não receber lembretes de compra</a>` : "Se não tiver mais interesse ou não quiser receber novos contatos, é só responder este e-mail avisando."}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
