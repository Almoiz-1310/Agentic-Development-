# Mobile Magic (HEA-7)

Next.js 15 electronics storefront with Supabase (Postgres + Storage). Run the SQL in `supabase/migrations/001_mobile_magic_schema.sql` in the Supabase SQL editor (or via CLI) before first use.

## Environment

Copy to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

- **Anon** key: public catalog reads in the browser and server components.
- **Service role** key: server-only — cart, wishlist, recently viewed, and admin mutations (never expose to the client).
- **ADMIN_PASSWORD**: gate for `/admin` (HTTP-only cookie). Change for anything beyond local demos.

## Scripts

- `npm run dev` — local dev
- `npm run build` / `npm start` — production

## QA checklist

- Home sections load from Supabase; hero and carousels render.
- `/products` search, category filter, sort.
- PDP add to cart / wishlist; `/cart` quantities; `/wishlist` remove.
- `/admin` login → products CRUD and categories CRUD.
