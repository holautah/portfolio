// Password gate for the whole site, run by Vercel before every request.
// The password lives in Vercel: Settings → Environment Variables → SITE_PASSWORD.
// If SITE_PASSWORD is not set, the site stays open.
import { next } from '@vercel/functions';

const COOKIE = 'site_auth';
const DAYS = 30;

async function tokenFor(password) {
  const data = new TextEncoder().encode(`portfolio:${password}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  const match = header.split(/;\s*/).find((c) => c.startsWith(name + '='));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

function page(error = false) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Password</title>
<style>
  *{box-sizing:border-box}
  html,body{height:100%;margin:0}
  body{display:grid;place-items:center;background:#fff;color:#111;
    font:13px/1.3 -apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
  form{width:min(240px,80vw);display:flex;flex-direction:column;gap:6px}
  label{font-size:11px;color:#8a8a8a}
  input{height:34px;padding:0 10px;border:1px solid #e3e3e3;border-radius:3px;background:#fff;color:#111;font-size:16px;outline:none}
  input:focus{border-color:#b5b5b5}
  button{height:34px;margin-top:2px;border:1px solid #e3e3e3;border-radius:3px;background:#fff;color:#111;font:inherit;cursor:pointer}
  button:hover{background:#f5f5f5}
  .err{margin:0;font-size:11px;color:#c33}
</style>
</head>
<body>
  <form method="post" action="/__auth">
    <label for="pw">Password</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" autofocus required />
    ${error ? '<p class="err">Wrong password</p>' : ''}
    <button type="submit">Enter</button>
  </form>
</body>
</html>`;
  return new Response(html, {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export default async function proxy(request) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return next();

  const expected = await tokenFor(password);
  if (readCookie(request, COOKIE) === expected) return next();

  const url = new URL(request.url);
  if (request.method === 'POST' && url.pathname === '/__auth') {
    const form = await request.formData();
    if (String(form.get('password') || '') === password) {
      return new Response(null, {
        status: 303,
        headers: {
          location: '/',
          'set-cookie': `${COOKIE}=${expected}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    return page(true);
  }

  return page(false);
}
