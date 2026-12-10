const SUPABASE_URL = "https://vyrbjbmxtqahtwmnulmu.supabase.co";
const ACCESS = "__Host-ai_access";
const REFRESH = "__Host-ai_refresh";
const COOKIE = "; Path=/; Secure; HttpOnly; SameSite=Lax";

function readCookies(request) {
  return Object.fromEntries((request.headers.get("Cookie") || "").split(";").map((part) => {
    const index = part.indexOf("=");
    return index < 0 ? ["", ""] : [part.slice(0, index).trim(), part.slice(index + 1).trim()];
  }).filter(([key]) => key));
}
function cookie(name, value, age) { return name + "=" + value + COOKIE + "; Max-Age=" + age; }
function cleared() {
  return [ACCESS + "=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0", REFRESH + "=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0"];
}
function json(body, status = 200, extraHeaders = {}) {
  const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" });
  for (const [name, value] of Object.entries(extraHeaders)) {
    if (name.toLowerCase() === "set-cookie" && Array.isArray(value)) {
      for (const item of value) headers.append("Set-Cookie", item);
    } else {
      headers.set(name, value);
    }
  }
  return new Response(JSON.stringify(body), { status, headers });
}
function authHeaders(env, token) {
  return { apikey: env.SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + token, Accept: "application/json" };
}
async function userFor(env, token) {
  const response = await fetch(SUPABASE_URL + "/auth/v1/user", { headers: authHeaders(env, token) });
  return response.ok ? response.json() : null;
}
async function refreshFor(env, token) {
  const response = await fetch(SUPABASE_URL + "/auth/v1/token?grant_type=refresh_token", {
    method: "POST", headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: token }),
  });
  if (!response.ok) return null;
  const session = await response.json();
  return session.access_token && session.refresh_token ? session : null;
}
async function sessionFor(request, env) {
  const cookies = readCookies(request);
  if (cookies[ACCESS]) {
    const user = await userFor(env, cookies[ACCESS]);
    if (user?.id) return { user, access: cookies[ACCESS], refresh: cookies[REFRESH], rotated: false };
  }
  if (!cookies[REFRESH]) return null;
  const session = await refreshFor(env, cookies[REFRESH]);
  if (!session) return null;
  const user = await userFor(env, session.access_token);
  return user?.id ? { user, access: session.access_token, refresh: session.refresh_token, rotated: true, expires: session.expires_in } : null;
}
function sessionCookieHeaders(session) {
  return [
    cookie(ACCESS, session.access_token, Math.min(Number(session.expires_in) || 3600, 86400)),
    cookie(REFRESH, session.refresh_token, 2592000),
  ];
}
function loginPage() {
  return new Response(`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#08090a"><title>Вход — AI-SISTEM.online"><style>
*{box-sizing:border-box}body{min-width:320px;min-height:100svh;margin:0;padding:24px;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 20%,#ff762f20,transparent 42%),#08090a;color:#f4f4f5;font:14px system-ui}main{width:min(100%,420px);padding:34px;border:1px solid #ffffff20;border-radius:18px;background:#111213}small{color:#ff843d;letter-spacing:.16em;font-weight:700}h1{font-size:30px;letter-spacing:-.06em}p{color:#999fa6;line-height:1.6}label{display:block;margin:18px 0 8px}input{width:100%;height:48px;padding:0 12px;border:1px solid #343638;border-radius:9px;background:#090a0b;color:white;font:inherit}button{width:100%;height:49px;margin-top:24px;border:0;border-radius:9px;background:linear-gradient(100deg,#ff762f,#f04d19);color:white;font:inherit;font-weight:700}button:disabled{opacity:.6}#status{min-height:22px;color:#ff9c79;font-size:12px}
</style><main><p style="font-weight:750;letter-spacing:.13em">AI-SISTEM</p><small>OWNER WORKSPACE</small><h1>Вход в систему</h1><p>Используйте существующий аккаунт AI-SISTEM.ru. Регистрация здесь не предусмотрена.</p><form id="form"><label for="identity">Электронная почта или логин</label><input id="identity" autocomplete="username" required maxlength="254"><label for="password">Пароль</label><input id="password" type="password" autocomplete="current-password" required maxlength="1024"><button id="submit">Войти</button><p id="status" role="status" aria-live="polite"></p></form></main><script>
const f=document.querySelector("#form"),b=document.querySelector("#submit"),s=document.querySelector("#status"),identityField=document.querySelector("#identity"),passwordField=document.querySelector("#password");f.addEventListener("submit",async e=>{e.preventDefault();b.disabled=true;b.textContent="Проверяем данные…";s.textContent="";try{const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identity:identityField.value.trim(),password:passwordField.value})});const d=await r.json();if(!r.ok)throw Error(d.error==="service_unavailable"?"Сервис авторизации временно недоступен.":"Неверный логин или пароль.");location.replace("/")}catch(x){s.textContent=x.message||"Не удалось связаться с сервером."}finally{b.disabled=false;b.textContent="Войти"}});
</script></html>`, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
async function login(request, env) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return json({ error: "forbidden" }, 403);
  const raw = await request.text();
  if (raw.length > 4096) return json({ error: "invalid_request" }, 400);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "invalid_request" }, 400); }
  const identity = typeof body.identity === "string" ? body.identity.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!identity || !password || password.length > 1024) return json({ error: "invalid_credentials" }, 400);
  let response;
  if (identity.includes("@")) {
    response = await fetch(SUPABASE_URL + "/auth/v1/token?grant_type=password", {
      method: "POST", headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: identity, password }),
    });
  } else {
    if (!/^[a-z0-9][a-z0-9._-]{2,29}$/i.test(identity)) return json({ error: "invalid_credentials" }, 401);
    response = await fetch(SUPABASE_URL + "/functions/v1/username-sign-in", {
      method: "POST", headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ username: identity.toLowerCase(), password }),
    });
  }
  if (response.status === 429) return json({ error: "rate_limited" }, 429);
  if (!response.ok) return json({ error: response.status >= 500 ? "service_unavailable" : "invalid_credentials" }, response.status >= 500 ? 503 : 401);
  const payload = await response.json();
  const session = payload.session || payload;
  if (!session.access_token || !session.refresh_token) return json({ error: "service_unavailable" }, 503);
  const user = await userFor(env, session.access_token);
  if (!user?.id) return json({ error: "invalid_credentials" }, 401);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookieHeaders(session) });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    if (path === "/login" || path === "/login/") {
      if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405 });
      const session = await sessionFor(request, env).catch(() => null);
      return session ? Response.redirect(new URL("/", url), 302) : loginPage();
    }
    if (path === "/api/login" && request.method === "POST") {
      try { return await login(request, env); } catch { return json({ error: "service_unavailable" }, 503); }
    }
    if (path === "/api/session" && request.method === "GET") {
      try {
        const session = await sessionFor(request, env);
        if (!session) return json({ authenticated: false }, 401, { "Set-Cookie": cleared() });
        const headers = session.rotated ? { "Set-Cookie": sessionCookieHeaders({ access_token: session.access, refresh_token: session.refresh, expires_in: session.expires }) } : {};
        return json({ authenticated: true, user: { id: session.user.id, email: session.user.email || null } }, 200, headers);
      } catch { return json({ authenticated: false }, 503); }
    }
    if (path === "/api/logout" && request.method === "POST") {
      if (request.headers.get("Origin") !== url.origin) return json({ error: "forbidden" }, 403, { "Set-Cookie": cleared() });
      const cookies = readCookies(request);
      if (cookies[ACCESS]) await fetch(SUPABASE_URL + "/auth/v1/logout", { method: "POST", headers: authHeaders(env, cookies[ACCESS]) }).catch(() => null);
      return json({ ok: true }, 200, { "Set-Cookie": cleared() });
    }
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method Not Allowed", { status: 405 });
    try {
      const session = await sessionFor(request, env);
      if (!session) return Response.redirect(new URL("/login", url), 302);
      const asset = await env.ASSETS.fetch(request);
      const headers = new Headers(asset.headers);
      headers.set("Cache-Control", path === "/" || path.endsWith(".html") ? "private, no-store" : "private, max-age=300");
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "same-origin");
      if (session.rotated) for (const value of sessionCookieHeaders({ access_token: session.access, refresh_token: session.refresh, expires_in: session.expires })) headers.append("Set-Cookie", value);
      return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
    } catch {
      return new Response("Сервис временно недоступен. Попробуйте обновить страницу позже.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
  },
};
