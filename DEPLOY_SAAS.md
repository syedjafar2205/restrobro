# Deploying RestroBro as a Free Cloud SaaS

Stack: **GitHub** + **Neon** (free PostgreSQL) + **Render** (free NestJS backend) + **Vercel** (free Next.js web app). No Docker and no credit card required to start.

---

## Step 1: Push this code to your GitHub

1. Go to [github.com/new](https://github.com/new) and create a new repository named `restrobro` (keep it empty—no README, no license).
2. In your terminal, run:
   ```bash
   cd /Users/jafar/.gemini/antigravity/scratch/restrobro
   git remote add mygithub https://github.com/<YOUR_USERNAME>/restrobro.git
   git push mygithub restrobro
   ```
   *(Keep the existing `LICENSE` and `NOTICE` files — this codebase is AGPL-3.0.)*

---

## Step 2: Create a free PostgreSQL database on Neon

1. Sign up at [neon.tech](https://neon.tech) (free, no credit card).
2. Create a new project named `restrobro`.
3. Copy the **Connection string** (it starts with `postgresql://` and ends with `?sslmode=require`). Save it for Step 3.

---

## Step 3: Deploy the Backend on Render

1. Sign up at [render.com](https://render.com) using your GitHub account.
2. Click **New + → Blueprint**.
3. Select your `restrobro` repository. Render reads [`render.yaml`](./render.yaml) automatically.
4. Fill in the prompted env vars:
   - `DATABASE_URL` → your Neon connection string from Step 2
   - `FRONTEND_ORIGIN` → temporary placeholder like `https://restrobro.vercel.app` (you'll update it in Step 5)
   - `CORS_ORIGIN` → same placeholder as `FRONTEND_ORIGIN`
5. Click **Apply**. Wait for the build and Prisma migrations to finish.
6. Copy your live backend URL (for example: `https://restrobro-backend.onrender.com`).
7. Also open **Environment** on Render and copy the auto-generated **`SETUP_TOKEN`** — you'll need it once in Step 6.

---

## Step 4: Deploy the Web App on Vercel

1. Sign up at [vercel.com](https://vercel.com) using your GitHub account.
2. Click **Add New → Project** and import your `restrobro` repository.
3. Configure these settings **before clicking Deploy**:
   - **Branch:** `restrobro`
   - **Root Directory:** `apps/web`
   - **Framework Preset:** Next.js
   - **Build Command:** `cd ../.. && corepack enable && pnpm --filter @restrobro/types build && pnpm --filter web build`
   - **Environment Variables:** add `BACKEND_URL` = `https://restrobro-backend.onrender.com` *(your exact Render URL from Step 3, no trailing slash)*
4. Click **Deploy**.
5. Once live, copy your Vercel URL (for example: `https://restrobro-xyz.vercel.app`).

---

## Step 5: Connect Vercel URL back to Render

1. Go back to your Render backend → **Environment**.
2. Update:
   - `FRONTEND_ORIGIN` = your exact Vercel URL (no trailing slash)
   - `CORS_ORIGIN` = your exact Vercel URL (no trailing slash)
3. Save changes (Render restarts automatically).

---

## Step 6: Create your first owner account

1. Visit `https://<your-vercel-url>/signup`.
2. Enter your **`SETUP_TOKEN`** (from Render Environment in Step 3) and create the first restaurant owner account.
3. After the first owner is created, `ALLOW_PUBLIC_SIGNUP=true` automatically lets any other restaurant sign up as its own isolated tenant.

---

## Notes for Live Restaurants
- **Render free plan sleep:** The free Render backend sleeps after 15 minutes of no traffic and takes ~30–50s to wake up on the first request. That's great for testing and demos; upgrade Render to **Starter (\$7/mo)** when real restaurants use it live.
- **AGPL-3.0 reminder:** Because RestroBro is derived from AGPL-3.0 code, if you run it as a public SaaS, users interacting with it over the network are entitled to the source code of your modified version.
