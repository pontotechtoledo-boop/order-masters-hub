import type Stripe from 'stripe';

// Shared by public purchase and authenticated billing; card wallets stay available.
export const checkoutPaymentOptions = {
  wallet_options: { link: { display: 'never' } },
  phone_number_collection: { enabled: false },
} satisfies Pick<Stripe.Checkout.SessionCreateParams, 'wallet_options' | 'phone_number_collection'>;