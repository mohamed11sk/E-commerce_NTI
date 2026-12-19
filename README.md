# E-commerce application

An Angular storefront and admin dashboard backed by an Express API, MongoDB, Cloudinary, and SMTP email.

## Project layout

- `frontend/` — Angular application; deploy to Cloudflare Pages.
- `backend/` — Express API; deploy to Vercel.
- `.github/workflows/ci-cd.yml` — pull-request checks and production deployment on pushes to `main`.

## Run locally

Requirements: Node.js 22 and npm.

1. Copy `backend/.env.example` to `backend/.env` and fill in the MongoDB, JWT, Cloudinary, and SMTP values.
2. Set `FRONTEND_URL=http://localhost:4200` in `backend/.env`.
3. Start the API:

   ```powershell
   cd backend
   npm ci
   npm run dev
   ```

4. In another terminal, start Angular:

   ```powershell
   cd frontend
   npm ci
   npm start
   ```

The API listens on `http://localhost:5000`; Angular's development configuration points there.

## Deploy

### 1. Deploy the API to Vercel

1. Create a Vercel project connected to this repository and set its **Root Directory** to `backend`.
2. Add the backend variables from `backend/.env.example` in **Vercel → Project → Settings → Environment Variables**. Use the actual Cloudinary, MongoDB, SMTP, and JWT credentials; set `NODE_ENV=production`, `STACKDEVELOP=production`, and `FRONTEND_URL` to the Cloudflare Pages site URL.
3. Deploy once and copy the resulting API origin, for example `https://your-api.vercel.app`.

`backend/vercel.json` routes API requests to the Express application. CORS allows the origin in `FRONTEND_URL` (or `http://localhost:4200` locally). The root `.gitignore` excludes environment files, dependencies, and generated build output; do not commit production credentials.

### 2. Deploy Angular to Cloudflare Pages

1. Create a Cloudflare Pages project and note its project name. The GitHub workflow deploys the built output directly, so a separate Cloudflare Git integration is not needed.
2. The Angular build output is `frontend/dist/final_Project/browser`. The `frontend/public/_redirects` file enables Angular client-side routes on page refresh.
3. Set the production API URL to the Vercel origin. The GitHub workflow reads it from the `API_URL` repository variable.

### 3. Enable GitHub Actions deployments

In **GitHub → Settings → Secrets and variables → Actions**, add these repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `CLOUDFLARE_API_TOKEN` — grant permission to deploy Cloudflare Pages.

Add these repository variables:

- `API_URL` — the HTTPS Vercel API origin, without a trailing slash.
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_PAGES_PROJECT` — the existing Pages project name.

The workflow installs dependencies, checks backend syntax, and builds Angular for pull requests and pushes. A push to `main` deploys the backend to Vercel and the Angular build to Cloudflare Pages. `workflow_dispatch` runs checks without deploying. The existing Angular test suite currently has failing specs, so it is not used as a deployment gate.

## Useful commands

```powershell
cd frontend
npm run build
npm test -- --watch=false
```

```powershell
cd backend
node --check index.js
```
