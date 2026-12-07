// Turns a cart from the browser into a priced order.
// Prices come ONLY from src/data/menu.js, never from the browser.
import { essences } from '../../src/data/menu.js';

const byId = Object.fromEntries(essences.map((e) => [e.id, e]));

/**
 * @param {Array<{id: string, qty: number}>} items
 * @returns {{ ok: true, lines: Array, totalNaira: number } | { ok: false, error: string }}
 */
export function priceOrder(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, error: 'Your cart is empty.' };
  }
  if (items.length > 20) {
    return { ok: false, error: 'Too many different items in one order.' };
  }

  const lines = [];
  for (const item of items) {
    const product = item && typeof item.id === 'string' ? byId[item.id] : undefined;
    if (!product) return { ok: false, error: 'An item in your cart is no longer available.' };
    const qty = item.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
      return { ok: false, error: 'Quantities must be between 1 and 20.' };
    }
    lines.push({ id: product.id, name: product.name, qty, unitNaira: product.price, lineNaira: product.price * qty });
  }

  const totalNaira = lines.reduce((sum, l) => sum + l.lineNaira, 0);
  return { ok: true, lines, totalNaira };
}
