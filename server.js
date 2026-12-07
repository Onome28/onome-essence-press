// Production server for Render (and any Node host).
// Serves the built site from dist/ and runs the same API handlers that
// Netlify Functions use, mounted at /api/*.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handler as checkout } from './netlify/functions/checkout.js';
import { handler as verify } from './netlify/functions/verify.js';
import { handler as subscribe } from './netlify/functions/subscribe.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const PORT = Number(process.env.PORT) || 10000;
const MAX_BODY = 64 * 1024;

const routes = { '/api/checkout': checkout, '/api/verify': verify, '/api/subscribe': subscribe };

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8'
};

const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://checkout.paystack.com; object-src 'none'"
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleApi(req, res, url, fn) {
  let body = '';
  try { body = await readBody(req); } catch {
    res.writeHead(413, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Request too large.' }));
  }
  // Adapt the Node request to the event shape the Netlify handlers expect
  const event = {
    httpMethod: req.method,
    body,
    isBase64Encoded: false,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
    headers: req.headers
  };
  try {
    const out = await fn(event);
    res.writeHead(out.statusCode, { ...SECURITY, ...(out.headers || {}) });
    res.end(out.body);
  } catch (err) {
    console.error('API error', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Something went wrong. Please try again.' }));
  }
}

async function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  let file = path.join(dist, pathname);
  // Stay inside dist/
  if (!file.startsWith(dist)) { res.writeHead(403); return res.end(); }

  let info = await stat(file).catch(() => null);
  if (!info || info.isDirectory()) {
    // Unknown paths fall back to the homepage
    file = path.join(dist, 'index.html');
    info = await stat(file).catch(() => null);
    if (!info) { res.writeHead(404); return res.end('Not found'); }
  }

  const ext = path.extname(file).toLowerCase();
  const cache = file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache';
  const data = await readFile(file);
  res.writeHead(200, {
    ...SECURITY,
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Content-Length': data.length,
    'Cache-Control': cache
  });
  res.end(req.method === 'HEAD' ? undefined : data);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    const api = routes[url.pathname];
    if (api) return await handleApi(req, res, url, api);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    return await serveStatic(req, res, url);
  } catch (err) {
    console.error('Server error', err);
    res.writeHead(500);
    res.end('Server error');
  }
});

server.listen(PORT, () => console.log(`ONOME ESSENCE PRESS listening on port ${PORT}`));
