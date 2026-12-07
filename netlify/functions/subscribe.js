// POST /api/subscribe  { email }
// Adds the address to the newsletter list (Buttondown). Keeps the API key on the server.
import { json, parseBody, EMAIL_RE } from '../lib/http.js';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const key = process.env.BUTTONDOWN_API_KEY;
  if (!key) {
    console.error('Newsletter is missing BUTTONDOWN_API_KEY');
    return json(503, { error: 'Sign-up is not available right now. Please try again later.' });
  }

  const body = parseBody(event);
  const email = String(body?.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return json(400, { error: 'Please enter a valid email address.' });

  try {
    const res = await fetch('https://api.buttondown.com/v1/subscribers', {
      method: 'POST',
      headers: { Authorization: `Token ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: email })
    });
    if (res.status === 201) return json(200, { ok: true });
    const text = await res.text();
    // Already subscribed counts as success for the visitor
    if (/already/i.test(text)) return json(200, { ok: true });
    console.error('Buttondown error', res.status, text);
    return json(502, { error: 'Could not subscribe right now. Please try again later.' });
  } catch (err) {
    console.error('Buttondown request error', err);
    return json(502, { error: 'Could not subscribe right now. Please try again later.' });
  }
};
