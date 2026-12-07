// POST /api/checkout  { email, items: [{ id, qty }] }
// Creates a Paystack transaction and returns the payment page URL.
import { json, parseBody, EMAIL_RE, siteUrl } from '../lib/http.js';
import { priceOrder } from '../lib/order.js';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const secret = process.env.PAYSTACK_SECRET_KEY;
  const site = siteUrl();
  if (!secret || !site) {
    console.error('Checkout is missing PAYSTACK_SECRET_KEY or SITE_URL');
    return json(503, { error: 'Checkout is not set up yet. Please call us to place your order.' });
  }

  const body = parseBody(event);
  if (!body) return json(400, { error: 'Invalid request.' });

  const email = String(body.email || '').trim();
  if (!EMAIL_RE.test(email)) return json(400, { error: 'Please enter a valid email address.' });

  const order = priceOrder(body.items);
  if (!order.ok) return json(400, { error: order.error });

  try {
    const res = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        amount: order.totalNaira * 100, // Paystack takes kobo
        currency: 'NGN',
        callback_url: `${site}/`,
        metadata: {
          amount_naira: order.totalNaira,
          items: order.lines.map((l) => ({ id: l.id, qty: l.qty }))
        }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.status || !data.data?.authorization_url) {
      console.error('Paystack initialize failed', res.status, data.message);
      return json(502, { error: 'Payment could not be started. Please try again.' });
    }
    return json(200, { authorization_url: data.data.authorization_url, reference: data.data.reference });
  } catch (err) {
    console.error('Paystack request error', err);
    return json(502, { error: 'Payment service is unreachable. Please try again.' });
  }
};
