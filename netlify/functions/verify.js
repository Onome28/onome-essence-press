// GET /api/verify?reference=...
// Confirms with Paystack that a payment succeeded and matches the amount we charged.
import { json } from '../lib/http.js';

export const handler = async (event) => {
  if (event.httpMethod !== 'GET') return json(405, { error: 'Method not allowed' });

  const secret = process.env.PAYSTACK_SECRET_KEY;
  const reference = String(event.queryStringParameters?.reference || '');
  if (!secret) return json(503, { paid: false, error: 'Payments are not set up.' });
  if (!/^[A-Za-z0-9._-]{4,100}$/.test(reference)) return json(400, { paid: false, error: 'Invalid reference.' });

  try {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` }
    });
    const data = await res.json().catch(() => ({}));
    const tx = data.data;
    const expectedKobo = (tx?.metadata?.amount_naira ?? -1) * 100;
    const paid = Boolean(data.status && tx?.status === 'success' && tx.currency === 'NGN' && tx.amount === expectedKobo);
    return json(200, { paid });
  } catch (err) {
    console.error('Paystack verify error', err);
    return json(502, { paid: false, error: 'Could not reach payment service.' });
  }
};
