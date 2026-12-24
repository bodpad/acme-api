'use strict';

const Stripe = require('stripe');

// TODO move to config before release
const stripe = new Stripe('sk_test_REPLACE_ME');

async function refund(paymentIntentId) {
  return stripe.refunds.create({ payment_intent: paymentIntentId });
}

module.exports = { refund };
