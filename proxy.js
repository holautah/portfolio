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
<title>Juan Rodo Fidalgo</title>
<style>
  *{box-sizing:border-box}
  html,body{height:100%;margin:0}
  body{display:grid;place-items:center;background:#2a2a2a;color:#fff;
    font:14px/1.3 "Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
  .blob{position:fixed;border-radius:50%;filter:blur(70px);background:#7d7d7d;opacity:.5;transform:rotate(-35deg)}
  .b1{width:34vw;height:60vh;left:20vw;top:12vh}.b2{width:30vw;height:66vh;left:44vw;top:6vh}
  .grain{position:fixed;inset:0;opacity:.18;mix-blend-mode:overlay;pointer-events:none;
    background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
  .top{position:fixed;inset:16px 16px auto 16px;display:flex;justify-content:space-between}
  .pill{display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:999px;font-size:12px;color:#111;background:#fff}
  .green{background:#c4f5a3}
  form{position:relative;width:min(320px,86vw);display:flex;flex-direction:column;gap:10px}
  h1{margin:0 0 18px;font-size:clamp(56px,9vw,120px);font-weight:500;line-height:.9;letter-spacing:-.03em;text-align:center}
  label{font-size:12px;opacity:.75}
  input{height:44px;padding:0 14px;border:1px solid rgba(255,255,255,.25);border-radius:10px;
    background:rgba(255,255,255,.1);color:#fff;font:16px inherit;outline:none;
    backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
  input:focus{border-color:#c4f5a3}
  button{height:44px;border:0;border-radius:999px;background:#fff;color:#111;font:inherit;font-size:14px;cursor:pointer}
  button:hover{background:#c4f5a3}
  .err{margin:0;color:#ffb3b3;font-size:12px}
</style>
</head>
<body>
  <div class="blob b1"></div><div class="blob b2"></div><div class="grain"></div>
  <div class="top"><span class="pill green">Juan Rodo Fidalgo</span><span class="pill">Senior Graphic &amp; Motion</span></div>
  <form method="post" action="/__auth">
    <h1>Hola!</h1>
    <label for="pw">Password</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" autofocus required />
    ${error ? '<p class="err">That password is not right. Try again.</p>' : ''}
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
