import { z } from 'zod';
import { validRegistrationDocument } from './registration';
import { selectedPlan } from './subscriptions';

export const purchaseInput = z.object({
  name: z.string().trim().min(2).max(200),
  company: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(254).transform(value => value.toLowerCase()),
  document: z.string().max(18).refine(validRegistrationDocument, 'Informe um CPF ou CNPJ válido.').transform(value => value.replace(/\D/g, '')),
  priceId: z.string().refine(value => Boolean(selectedPlan(value)), 'Plano inválido'),
  environment: z.enum(['sandbox', 'live']),
  acceptedTerms: z.literal(true),
});

export function paidPurchaseCanActivate(status: string, payload: Record<string, unknown>, now = Date.now()) {
  if (payload['priceId'] === 'pontotech_lifetime' && payload['periodEnd'] === 'infinity') return status === 'paid' && payload['status'] === 'active';
  const end = typeof payload['periodEnd'] === 'string' ? Date.parse(payload['periodEnd']) : NaN;
  return status === 'paid' && ['active', 'trialing'].includes(String(payload['status'])) && end > now;
}

// Only the webhook's verified, persisted purchase can supply this association.
export function publicPurchasePaymentPayload(payload: Record<string, unknown>, purchaseId: string) {
  return { ...payload, checkoutId: z.string().uuid().parse(purchaseId) };
}

// Email capabilities and checkout capabilities are different credentials; neither is an email lookup.
export const purchaseActivationInput = z.union([
  z.object({ purchaseId: z.string().uuid(), token: z.string().min(32).max(100), password: z.string().min(8).max(128) }).strict(),
  z.object({ purchaseId: z.string().uuid(), browserToken: z.string().min(64).max(100), password: z.string().min(8).max(128) }).strict(),
]);

export function purchaseReadyForPassword(purchase: {
  status: string; user_id: string | null; invite_token_hash: string | null;
  activation_expires_at: string | null; paid_payload: unknown;
}, now = Date.now()) {
  const payload = purchase.paid_payload;
  return Boolean(purchase.user_id && purchase.invite_token_hash && purchase.activation_expires_at
    && Date.parse(purchase.activation_expires_at) > now
    && payload && typeof payload === 'object' && !Array.isArray(payload)
    && paidPurchaseCanActivate(purchase.status, payload as Record<string, unknown>, now));
}
