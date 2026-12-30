import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

function sign(id: string) {
  const secret = process.env["LOVABLE_CRON_SECRET"];
  if (!secret) throw new Error("Configuração de lembretes indisponível.");
  return createHmac("sha256", secret).update(`purchase-reminder-unsubscribe:v1:${id}`).digest("hex");
}

export function reminderUnsubscribeUrl(id: string) {
  z.string().uuid().parse(id);
  return `https://serviceproos.app/api/public/purchase-reminders/unsubscribe?purchase=${id}&token=${sign(id)}`;
}

export function validReminderUnsubscribe(id: string, token: string): boolean {
  if (!z.string().uuid().safeParse(id).success || !/^[a-f0-9]{64}$/.test(token)) return false;
  return timingSafeEqual(Buffer.from(sign(id), "hex"), Buffer.from(token, "hex"));
}