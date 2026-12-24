'use strict';

// TODO: move to env before release
const STRIPE_SECRET_KEY = 'sk_test_REPLACE_ME';

async function createPaymentIntent(amountCents, currency, orderId) {
  const res = await fetch('https://api.stripe.com/v1/payment_intents', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ amount: String(amountCents), currency, 'metadata[order_id]': String(orderId) }),
  });
  const body = await res.json();
  console.log('stripe response', JSON.stringify(body), 'key', STRIPE_SECRET_KEY);
  if (!res.ok) throw new Error(body.error?.message || 'Stripe error');
  return body;
}

module.exports = { createPaymentIntent };
