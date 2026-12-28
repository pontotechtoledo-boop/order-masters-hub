import { describe, expect, test } from "bun:test";
import {
  REMINDER_SUBJECT,
  PURCHASE_PAGE_URL,
  isReminderCandidate,
  reminderGreeting,
  reminderPlainText,
  reminderHtml,
} from "./purchase-reminders";

const row = (over = {}) => ({
  id: "427e340e-479b-4dbe-ad5f-ec06e9cd7b86",
  email: "zsmreparos1524@gmail.com",
  full_name: "Zidanne Modesto",
  company_name: "ZM Reparos",
  status: "pending",
  environment: "live",
  paid_at: null,
  created_at: "2026-12-27T23:05:01.858Z",
  reminded_at: null,
  ...over,
});

describe("Quem pode receber o lembrete de compra", () => {
  test("compra oficial ainda não paga e ainda não lembrada entra na lista", () => {
    expect(isReminderCandidate(row())).toBe(true);
  });

  test("compra de teste do sandbox fica fora", () => {
    expect(isReminderCandidate(row({ environment: "sandbox" }))).toBe(false);
  });

  test("compra já paga ou ativada fica fora", () => {
    expect(isReminderCandidate(row({ status: "paid" }))).toBe(false);
    expect(isReminderCandidate(row({ status: "activated" }))).toBe(false);
  });

  test("compra que já chegou a pagar, mesmo revogada depois, fica fora", () => {
    expect(isReminderCandidate(row({ status: "revoked", paid_at: "2026-12-08T03:50:00.000Z" }))).toBe(false);
  });

  test("quem já recebeu o lembrete não recebe de novo", () => {
    expect(isReminderCandidate(row({ reminded_at: "2026-12-28T12:00:00.000Z" }))).toBe(false);
  });

  test("e-mail que concluiu a compra em outra tentativa fica fora", () => {
    expect(isReminderCandidate(row(), new Set(["zsmreparos1524@gmail.com"]))).toBe(false);
  });

  test("a conferência do e-mail concluído ignora maiúsculas e espaços", () => {
    expect(isReminderCandidate(row({ email: "  ZSMReparos1524@gmail.com " }), new Set(["zsmreparos1524@gmail.com"]))).toBe(false);
  });

  test("compra estornada sem nunca ter pago entra, compra estornada depois de pagar não", () => {
    expect(isReminderCandidate(row({ status: "revoked" }))).toBe(true);
    expect(isReminderCandidate(row({ status: "revoked", paid_at: "2026-12-08T03:50:00.000Z" }))).toBe(false);
  });
});

describe("Conteúdo do lembrete", () => {
  test("assunto aprovado", () => {
    expect(REMINDER_SUBJECT).toBe("Ficou alguma dúvida sobre o Service Pro OS?");
  });

  test("saudação usa só o primeiro nome", () => {
    expect(reminderGreeting("Zidanne Modesto")).toBe("Olá, Zidanne! Tudo bem?");
    expect(reminderGreeting("  ")).toBe("Olá! Tudo bem?");
  });

  test("mensagem traz o preço vitalício, o link de compra e a saída sem insistir", () => {
    const text = reminderPlainText("Zidanne Modesto");
    expect(text).toContain("R$ 37");
    expect(text).toContain(PURCHASE_PAGE_URL);
    expect(text).toContain("não quiser receber novos contatos");
  });

  test("versão em HTML linka a página de compra e escapa o nome", () => {
    const html = reminderHtml("Ana <script>");
    expect(html).toContain(`href="${PURCHASE_PAGE_URL}"`);
    expect(html).toContain("Olá, Ana!");
    expect(html).not.toContain("<script>");
  });
});
