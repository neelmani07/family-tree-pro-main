# Jamsi's Lineage Tree Frontend

Vite React frontend for **Jamsi's Lineage Tree**, a private family ancestry archive backed by the Spring Boot API in:

```text
/Users/pws/workspace/vanshavriksh-backend
```

This is the active frontend app. The old backend-repo `frontend/` scaffold has been removed.

---

## Current Features

| Area | Status |
|------|--------|
| Home page with archive entry cards | Done |
| Static "The Legend of Jamsi" page | Done |
| Public image repository and upload | Done |
| Public expandable new updates page | Done |
| Admin update management page | Done |
| Member search | Done |
| Member profile page | Done |
| Interactive React Flow family tree | Done |
| Admin login and protected routes | Done |
| Admin member create/edit/photo upload | Done |
| Admin marriage, parent-child, and merge tools | Done |
| Vercel SPA rewrite config | Done |

---

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS + shadcn/ui
- React Router
- React Flow
- Framer Motion
- Zustand
- React Hook Form + Zod
- Axios
- Vitest

---

## Local Setup

Install dependencies:

```bash
npm install
```

Create local env:

```bash
cp .env.example .env.local
```

Default `.env.example`:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Run locally:

```bash
npm run dev
```

The Vite dev server is configured to use port `8080` by default. If your backend is also on `8080`, run the frontend on another port:

```bash
npm run dev -- --port 5173
```

---

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | Spring Boot backend API root |

Local example:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Vercel production example:

```text
VITE_API_BASE_URL=https://<your-render-backend>.onrender.com
```

Only variables prefixed with `VITE_` are exposed to the frontend bundle.

---

## Routes

| Route | Purpose | Backend endpoints |
|-------|---------|-------------------|
| `/public-home` | Home page | None |
| `/legend` | Static "The Legend of Jamsi" stories | None |
| `/gallery` | Public image repository and upload | `GET/POST /gallery/images` |
| `/updates` | Public expandable updates | `GET /updates` |
| `/search` | Member search | `GET /search`, `GET /members` |
| `/profile/:id` | Member profile | `GET /members/{id}` |
| `/tree/:rootId` | Interactive family tree | `GET /tree/root/{id}`, `GET /tree/children/{parentId}` |
| `/admin/login` | Admin login | `POST /admin/login` |
| `/admin/dashboard` | Admin dashboard | `GET /members`, `DELETE /members/{id}` |
| `/admin/member-form` | Add/edit member | `POST /members`, `PUT /members/{id}`, `POST /members/{id}/photo` |
| `/admin/marriage` | Add marriage | `POST /marriages` |
| `/admin/relation` | Add parent-child | `POST /relations/child` |
| `/admin/merge` | Merge duplicate members | `POST /members/merge` |
| `/admin/updates` | Manage updates | `GET /admin/updates`, `POST/DELETE /updates` |

Admin routes are guarded by `ProtectedRoute`. The Axios client attaches `Authorization: Bearer <jwt>` from local storage and redirects to `/admin/login` on `401`.

---

## Project Layout

```text
src/
  assets/             Hero image and static assets
  components/         Layout, Navbar, Footer, member cards, tree nodes, ui components
  hooks/              Toast/mobile hooks
  lib/
    api/              Axios client and endpoint helpers
    types/            API types
  pages/              Public pages and admin pages
  store/              Auth and theme state
  test/               Vitest setup and tests
  index.css           Design tokens and global styles
```

Important files:

- `src/lib/api/client.ts`: API base URL, token injection, 401 handling, asset URL resolving
- `src/lib/api/endpoints.ts`: backend endpoint wrappers
- `src/App.tsx`: route definitions
- `vercel.json`: Vercel rewrite to `index.html` for React Router deep links

---

## Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run preview   # Preview production build
npm run test      # Run Vitest tests
npm run lint      # Run ESLint
```

---

## Production Build

```bash
npm run build
```

Output directory:

```text
dist
```

Preview production build:

```bash
npm run preview
```

---

## Vercel Deployment

Recommended free-tier deployment:

1. Push this frontend repo to GitHub.
2. Create a Vercel project from the repo.
3. Framework preset: **Vite**.
4. Build command:

   ```bash
   npm run build
   ```

5. Output directory:

   ```text
   dist
   ```

6. Set environment variable:

   ```text
   VITE_API_BASE_URL=https://<your-render-backend>.onrender.com
   ```

7. Deploy.

`vercel.json` is included so direct visits or refreshes on routes like `/gallery`, `/updates`, and `/admin/login` return `index.html` and let React Router handle the route.

After Vercel deploys, copy the Vercel URL into the backend Render env var:

```text
APP_CORS_ORIGINS=https://<your-vercel-app>.vercel.app
```

---

## Full Free-Tier Launch Plan

| Layer | Service |
|-------|---------|
| Frontend | Vercel Hobby |
| Backend | Render Free Web Service |
| Database | Supabase Free Postgres |
| Image storage | Cloudinary Free |

Execution order:

1. Deploy backend to Render with Supabase and Cloudinary env vars.
2. Confirm backend Swagger or `/members` responds.
3. Deploy frontend to Vercel with `VITE_API_BASE_URL` pointing to Render.
4. Update backend `APP_CORS_ORIGINS` to the Vercel URL.
5. Redeploy backend if needed.
6. Smoke test the frontend.

Free-tier realities:

- Render free services may sleep after inactivity.
- First request after sleep can be slow.
- Supabase and Cloudinary free plans have usage limits.

---

## Smoke Test Checklist

After deploy:

1. Open `/public-home`.
2. Click the home-page cards for tree, search, legend, gallery, and updates.
3. Open `/search` and search for a seeded member.
4. Open `/tree/1`.
5. Open `/gallery` and upload an image.
6. Open `/updates`.
7. Login at `/admin/login`.
8. Create or edit a member.
9. Upload a member photo.
10. Add a news update at `/admin/updates`.
11. Confirm the update appears publicly on `/updates`.

---

## Notes

- JWT is stored in local storage under `vanshavriksh.token`.
- Theme is persisted under `vanshavriksh.theme`.
- `resolveAsset()` handles both relative local upload URLs and absolute Cloudinary URLs.
- Gallery upload is intentionally public.
- Member writes and update management require admin login.
