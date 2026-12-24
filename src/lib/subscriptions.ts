export const subscriptionPlans = [
  { id: "pontotech_monthly", name: "Mensal", amount: 2990, interval: "month", frequency: 1, period: "por mês", renewal: "Renovação a cada mês" },
  { id: "pontotech_quarterly", name: "Trimestral", amount: 6990, interval: "month", frequency: 3, period: "a cada 3 meses", renewal: "Renovação a cada 3 meses" },
  { id: "pontotech_yearly", name: "Anual", amount: 29990, interval: "year", frequency: 1, period: "por ano", renewal: "Renovação a cada ano" },
] as const;
/** Pagamento único: acesso permanente, sem renovação. É a oferta vendida a novos clientes. */
export const lifetimePlan = { id: "pontotech_lifetime", name: "Vitalício", amount: 3700, interval: null, frequency: 0, period: "pagamento único", renewal: "Sem mensalidade" } as const;
/** Verified former prices remain valid only for their original Stripe price objects.
 * Replacing a lookup key must not break delayed Pix settlement or refunds. */
const formerLifetimePrices: Record<string, number> = {
  price_1Uihgb7JUi2cQ6xCrCtVCtUg: 12700, // test
  price_1UijzC9EqN5wotlWkJmrG3vp: 12700, // live
};
export function lifetimeSettlementAmount(price: { id: string; lookup_key: string | null; metadata?: Record<string, string>; currency: string; unit_amount: number | null } | null | undefined) {
  if (!price || price.currency !== "brl") return null;
  const former = formerLifetimePrices[price.id];
  if (former !== undefined) return price.unit_amount === former ? former : null;
  const identity = price.lookup_key ?? price.metadata?.["lovable_external_id"];
  return identity === lifetimePlan.id && price.unit_amount === lifetimePlan.amount ? lifetimePlan.amount : null;
}
export const allPlans = [...subscriptionPlans, lifetimePlan] as const;
export type PlanId = (typeof allPlans)[number]["id"];
export const LIFETIME_PERIOD_END = "infinity";
export const isLifetimePlan = (id: string | null | undefined) => id === lifetimePlan.id;
/** December messaging is seasonal only; it never changes the checkout amount. */
export const isDecemberOffer = (now = new Date()) => now.getUTCMonth() === 11;
/** Planned normal price, not a claim about a previously charged price. */
export const lifetimeNormalPrice = 32700;
export const lifetimeDecemberSaving = lifetimeNormalPrice - lifetimePlan.amount;
export function selectedPlan(value: unknown): PlanId | undefined {
  return allPlans.find(plan => plan.id === value)?.id;
}
export const formatPlanPrice = (amount: number) => (amount / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function findPlan(id: string) {
  const plan = allPlans.find(plan => plan.id === id);
  if (!plan) throw new Error("Plano inválido.");
  return plan;
}
/** Dias extras de uso após o fim do período pago, com aviso para renovar. */
export const RENEWAL_GRACE_MS = 7 * 86400000;
export function isInRenewalGrace(subscription: { status: string; current_period_end: string | null } | null, now = Date.now()) {
  if (!subscription?.current_period_end || subscription.status !== "active") return false;
  const end = Date.parse(subscription.current_period_end);
  return now >= end && now < end + RENEWAL_GRACE_MS;
}
export function hasPaidAccess(subscription: { status: string; current_period_end: string | null; first_failed_at?: string | null } | null, now = Date.now()) {
  if (!subscription) return false;
  if (subscription.current_period_end === LIFETIME_PERIOD_END) return subscription.status === "active";
  if (subscription.status === "past_due") return Boolean(subscription.first_failed_at && now < Date.parse(subscription.first_failed_at) + 7 * 86400000);
  if (subscription.status === "canceled") return Boolean(subscription.current_period_end && Date.parse(subscription.current_period_end) > now);
  return ["active", "trialing"].includes(subscription.status) && Boolean(subscription.current_period_end && Date.parse(subscription.current_period_end) + RENEWAL_GRACE_MS > now);
}