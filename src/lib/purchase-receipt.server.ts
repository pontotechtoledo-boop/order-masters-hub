import { createStripeClient } from './stripe.server';
import { paidInvoiceReceipt } from './ads-measurement';
export async function receiptForPaidSession(sessionId: string) {
  const stripe = createStripeClient('live');
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (!session.livemode || session.payment_status !== 'paid' || session.status !== 'complete') return null;
  if (session.mode === 'payment') {
    // Lifetime license: the settled PaymentIntent is the deduplicated transaction.
    const paymentId = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id;
    if (!paymentId) return null;
    const payment = await stripe.paymentIntents.retrieve(paymentId);
    if (payment.status !== 'succeeded' || !payment.livemode || payment.amount_received <= 0) return null;
    return { transactionId: payment.id, value: payment.amount_received / 100, currency: payment.currency.toUpperCase() };
  }
  if (session.mode !== 'subscription' || !session.invoice) return null;
  const invoice = await stripe.invoices.retrieve(typeof session.invoice === 'string' ? session.invoice : session.invoice.id);
  return paidInvoiceReceipt({ ...invoice, paid: invoice.status === 'paid' && invoice.amount_remaining === 0 });
}