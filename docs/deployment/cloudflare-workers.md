# Cloudflare Workers deployment and authentication

**Status:** implementation prepared in branch `hosting/cloudflare-workers-auth`; not deployed or production-verified.

## Runtime layout

- `wrangler.toml` defines the Worker and its Static Assets binding.
- `worker/index.js` is the request gateway.
- `public/` contains the static workspace files that the Worker may serve after authentication.
- The root `index.html` remains synchronized with `public/index.html` while GitHub Pages is retained as a rollback target.

The Worker must run before static asset delivery (`assets.run_worker_first = true`). Otherwise a direct request to a static file could bypass the authentication gate.

## Identity provider

The only identity provider is the existing Supabase Auth project owned by AI-SISTEM.ru:

- Project reference: `vyrbjbmxtqahtwmnulmu`.
- Sign-in by email uses the Supabase password-token endpoint.
- Sign-in by username uses the existing `username-sign-in` Edge Function.
- The Edge Function currently accepts requests without an Origin header, which permits the Worker-to-Function server request. Browser-origin CORS policy remains unchanged.
- The Worker validates the returned access token through `/auth/v1/user`.

No registration flow or second user database is introduced.

## Session handling

- Access and refresh tokens are stored in `Secure; HttpOnly; SameSite=Lax; Path=/` cookies with the `__Host-` prefix.
- The Worker refreshes expired sessions using Supabase refresh-token rotation and replaces both cookies.
- Logout revokes the current access-token session where possible and clears both browser cookies.
- Login and logout POST requests require a same-origin `Origin` header.
- Authentication failures fail closed: protected files are not returned if Supabase cannot confirm a valid session.
- The Worker does not use a Supabase secret/service-role key.

The publishable key in `wrangler.toml` is intentionally public and is already used by the public AI-SISTEM.ru client. It is not an authorization credential.

## Deployment prerequisites

1. Confirm the Cloudflare account and zone for `ai-sistem.online`.
2. Deploy this Worker with Wrangler or an authorized Cloudflare deployment integration.
3. Attach `ai-sistem.online` as the Worker custom domain and wait for its TLS certificate to become active.
4. Verify `/login`, email sign-in, username sign-in, session refresh, logout, and direct requests to static asset paths.
5. Verify the site from networks in Russia as well as other locations. Cloudflare cannot guarantee availability where an ISP blocks or degrades Cloudflare traffic.
6. Only after the Worker and custom domain pass verification, change the domain's publishing path away from GitHub Pages. Keep the GitHub Pages source intact until rollback is no longer needed.

Do not expose an unauthenticated static origin for private workspace files. GitHub Pages must not remain a publicly accessible copy of private workspace content after migration.

## Rollback

Keep the GitHub Pages deployment configuration and repository history until the Cloudflare deployment is confirmed. If the Worker fails validation, restore the previous domain publishing path and investigate before retrying.

## Verification still required

- Cloudflare account access and zone ownership.
- Worker deployment and custom-domain binding.
- TLS certificate issuance.
- Live browser checks for login, refresh, logout, protected HTML and static assets.
- Access checks from Russian networks and multiple providers.
- Review of Supabase Auth rate limits and production behavior under concurrent asset requests.
