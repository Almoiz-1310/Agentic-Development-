# Mobile Magic (HEA-7 / HEA-8)

Next.js 15 electronics storefront with Supabase (Postgres + Storage + Auth). Apply SQL migrations in order under `supabase/migrations/` in the Supabase SQL editor (or via Supabase CLI) before first use.

## Environment

Copy to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAILS=
```

- **Anon** key: public catalog reads in the browser and server components; Supabase Auth in the browser.
- **Service role** key: server-only — cart, wishlist, recently viewed mutations, and admin catalog mutations (never expose to the client).
- **ADMIN_EMAILS**: comma-separated list of addresses allowed to use `/admin` after signing in with Supabase. In **production**, this must be set or no one can access the admin console. In **development**, if unset, any signed-in user may open `/admin` (convenient for local demos).

Legacy `ADMIN_PASSWORD` / `mm_admin` admin login has been removed in favor of Supabase Auth.

## Auth (HEA-8)

Enable **Email** provider under Authentication → Providers in the Supabase dashboard. After running `002_auth_profiles_user_cart.sql`, new users get a `public.profiles` row via a trigger on `auth.users`.

Routes:

- `/login`, `/signup` — email/password; password rules enforced in-app (see signup form).
- `/cart`, `/wishlist`, `/account` — require a session (middleware + server actions).
- `/admin` — requires a session and an email listed in `ADMIN_EMAILS` (production), or any signed-in user in development when `ADMIN_EMAILS` is unset.

## Scripts

- `npm run dev` — local dev
- `npm run build` / `npm start` — production

## QA checklist

- Home sections load from Supabase; hero and carousels render.
- `/products` search, category filter, sort.
- Sign up, confirm email if required by project settings, sign in; session survives refresh.
- PDP add to cart / wishlist prompts sign-in when logged out; works when signed in; `/cart` and `/wishlist` require auth.
- `/admin` accessible only for allowed emails (or dev fallback); legacy `/admin/login` redirects to `/login?next=/admin`.
