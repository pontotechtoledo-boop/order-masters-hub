import { expect, test } from 'bun:test';
import { checkoutPaymentOptions } from './checkout-options';

test('checkout does not offer Link enrollment', () => {
  expect(checkoutPaymentOptions.wallet_options.link.display).toBe('never');
});

test('checkout does not request a phone number', () => {
  expect(checkoutPaymentOptions.phone_number_collection.enabled).toBe(false);
});