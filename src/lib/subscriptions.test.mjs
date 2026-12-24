import { describe, expect, test } from "bun:test";
import { findPlan, hasPaidAccess, isInRenewalGrace, selectedPlan, isDecemberOffer, lifetimeNormalPrice, lifetimeDecemberSaving, lifetimeSettlementAmount } from "./subscriptions";
describe("Planos aprovados", () => {
  test("preço normal informado é R$ 327", () => {
    expect(lifetimeNormalPrice).toBe(32700);
  });
  test("condição de R$ 37 economiza R$ 290 sobre o normal previsto", () => {
    expect(lifetimeDecemberSaving).toBe(29000);
    expect(lifetimeNormalPrice - findPlan('pontotech_lifetime').amount).toBe(lifetimeDecemberSaving);
  });
  test("destaque de dezembro não permanece em janeiro", () => {
    expect(isDecemberOffer(new Date("2026-12-03T22:21:00Z"))).toBe(true);
    expect(isDecemberOffer(new Date("2027-01-01T00:00:00Z"))).toBe(false);
    expect(findPlan("pontotech_lifetime").amount).toBe(3700);
  });
  test("escolha antecipada aceita o vitalício e os planos anteriores do catálogo", () => {
    for (const id of ["pontotech_monthly", "pontotech_quarterly", "pontotech_yearly", "pontotech_lifetime"]) expect(selectedPlan(id)).toBe(id);
    expect(selectedPlan("outro_plano")).toBeUndefined();
    expect(selectedPlan(null)).toBeUndefined();
  });
  test("conta sem assinatura ou período pago não libera recursos", () => {
    expect(hasPaidAccess(null)).toBe(false);
    expect(hasPaidAccess({ status: "active", current_period_end: null })).toBe(false);
    expect(hasPaidAccess({ status: "pending", current_period_end: "2026-12-05T00:00:00Z" }, Date.parse("2026-11-05T00:00:00Z"))).toBe(false);
  });
  for (const day of ["2026-11-03", "2026-11-10"]) test(`renovar em ${day} restaura acesso antes ou depois da tolerância`, () => {
    const now = Date.parse(`${day}T00:00:00Z`);
    const renewed = { status: "active", first_failed_at: null, current_period_end: "2026-12-10T00:00:00Z" };
    expect(hasPaidAccess(renewed, now)).toBe(true);
    expect(isInRenewalGrace(renewed, now)).toBe(false);
  });
  test("mensal R$ 29,90 por mês", () => { expect(findPlan("pontotech_monthly")).toMatchObject({ amount: 2990, interval: "month", frequency: 1 }); });
  test("trimestral R$ 69,90 a cada três meses", () => { expect(findPlan("pontotech_quarterly")).toMatchObject({ amount: 6990, interval: "month", frequency: 3 }); });
  test("anual R$ 299,90 por ano", () => { expect(findPlan("pontotech_yearly")).toMatchObject({ amount: 29990, interval: "year", frequency: 1 }); });
  test("vitalício custa R$ 37 em pagamento único, sem recorrência", () => {
    expect(findPlan("pontotech_lifetime")).toMatchObject({ amount: 3700, interval: null, frequency: 0 });
  });
  test("licença vitalícia confirmada mantém acesso sem vencimento", () => {
    const license = { status: "active", current_period_end: "infinity" };
    expect(hasPaidAccess(license, Date.parse("2100-12-03T00:00:00Z"))).toBe(true);
    expect(isInRenewalGrace(license, Date.parse("2100-12-03T00:00:00Z"))).toBe(false);
  });
  test("licença vitalícia revogada por reembolso não libera acesso", () => {
    expect(hasPaidAccess({ status: "unpaid", current_period_end: "infinity" })).toBe(false);
  });
  test("pagamento vitalício pendente não libera acesso permanente", () => {
    expect(hasPaidAccess({ status: "pending", current_period_end: "infinity" })).toBe(false);
  });
  test("rejeita plano desconhecido", () => { expect(() => findPlan("pontotech_weekly")).toThrow("Plano inválido."); });
  test("assinatura renovada libera uso e não mantém aviso de vencimento", () => {
    const renewed = { status: "active", current_period_end: "2026-12-05T00:00:00Z" };
    expect(hasPaidAccess(renewed, Date.parse("2026-11-05T00:00:00Z"))).toBe(true);
    expect(isInRenewalGrace(renewed, Date.parse("2026-11-05T00:00:00Z"))).toBe(false);
  });
  test("reembolso ou contestação não libera escrita", () => expect(hasPaidAccess({ status: "unpaid", current_period_end: "2026-12-05T00:00:00Z" }, Date.parse("2026-11-05T00:00:00Z"))).toBe(false));
  test("cancelamento preserva período pago", () => {
    expect(hasPaidAccess({ status: "canceled", current_period_end: "2026-11-01T00:00:00Z" }, Date.parse("2026-10-10T00:00:00Z"))).toBe(true);
    expect(hasPaidAccess({ status: "canceled", current_period_end: "2026-11-01T00:00:00Z" }, Date.parse("2026-11-01T00:00:00Z"))).toBe(false);
  });
  test("tolerância termina exatamente em sete dias", () => {
    const sub = { status: "past_due", current_period_end: null, first_failed_at: "2026-10-10T00:00:00Z" };
    expect(hasPaidAccess(sub, Date.parse("2026-10-16T23:59:59Z"))).toBe(true);
    expect(hasPaidAccess(sub, Date.parse("2026-10-17T00:00:00Z"))).toBe(false);
  });
  test("plano vencido continua por mais 7 dias com aviso", () => {
    const sub = { status: "active", current_period_end: "2026-11-01T00:00:00Z" };
    expect(isInRenewalGrace(sub, Date.parse("2026-11-03T00:00:00Z"))).toBe(true);
    expect(hasPaidAccess(sub, Date.parse("2026-11-07T23:59:59Z"))).toBe(true);
    expect(hasPaidAccess(sub, Date.parse("2026-11-08T00:00:00Z"))).toBe(false);
  });
});

const currentPrice = { id: "price_new", lookup_key: "pontotech_lifetime", currency: "brl", unit_amount: 3700 };
test("novo pagamento vitalício exige R$ 37 no catálogo correto", () => {
  expect(lifetimeSettlementAmount(currentPrice)).toBe(3700);
  expect(lifetimeSettlementAmount({...currentPrice, unit_amount: 12700})).toBeNull();
  expect(lifetimeSettlementAmount({...currentPrice, lookup_key: "other"})).toBeNull();
  expect(lifetimeSettlementAmount({...currentPrice, currency: "usd"})).toBeNull();
});
test("Pix e estornos anteriores preservam o valor dos preços originais verificados", () => {
  for (const id of ["price_1Uihgb7JUi2cQ6xCrCtVCtUg", "price_1UijzC9EqN5wotlWkJmrG3vp"]) {
    expect(lifetimeSettlementAmount({...currentPrice, id, lookup_key: null, unit_amount: 12700})).toBe(12700);
    expect(lifetimeSettlementAmount({...currentPrice, id, unit_amount: 3700})).toBeNull();
  }
  expect(lifetimeSettlementAmount(null)).toBeNull();
});
