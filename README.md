# Portfolio Website

The project is now split into `frontend` and `backend` folders.

## Structure

```text
frontend/
  index.html
  css/styles.css
  js/main.js

backend/
  package.json
  .env.example
  src/
  sql/schema.sql
```

## Frontend

Open `frontend/index.html` in a browser or serve the folder with a static dev server.
The page loads projects from the API and sends contact form submissions to the backend.

New pages added:
- `frontend/projects.html` — standalone projects listing page.
- `frontend/project.html` — project details page (opened from listing).
- `frontend/404.html` and `frontend/500.html` — friendly error pages.

Quick static serve example (using `http-server`):

```bash
cd frontend
npx http-server -c-1 -p 8080
# then open http://localhost:8080
```

## Backend

Install dependencies inside `backend` and start the API:

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:5000` by default.

## Database Setup in phpMyAdmin

1. Open phpMyAdmin.
2. Import `backend/sql/schema.sql`.
3. Update `backend/.env` with your MySQL credentials.

The schema creates:

- `projects` for portfolio items
- `contacts` for form submissions

## API Endpoints

- `GET /api/health`
- `GET /api/portfolio/projects`
- `GET /api/portfolio/projects/:id`
- `POST /api/contact/submit`
- `GET /api/contact/all`

## Security

### Backend (Express)

- **Helmet** — security headers (CSP, X-Frame-Options, X-Content-Type-Options, etc.)
- **Rate limiting** — 100 req/15min globally, 10 req/15min on contact form
- **Input validation** — HTML stripping, length caps, email format check
- **Body size limit** — JSON payloads limited to 10KB
- **Parameterized queries** — all SQL uses `?` placeholders (prevents SQLi)

### Reverse Proxy (Nginx)

- **TLS 1.3 only** — no legacy protocols
- **HSTS preload** — `max-age=63072000; includeSubDomains; preload`
- **Security headers** — CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy
- **Let's Encrypt** — ACME challenge endpoint at `/.well-known/acme-challenge/`

### Edge (Cloudflare)

See `infra/cloudflare-config.md` for WAF rules, DDoS protection, and geo-blocking setup.

### CI/CD

The `.github/workflows/security-ci.yml` pipeline runs on every push:
1. **CodeQL** — GitHub's SAST engine for JavaScript
2. **Snyk** — dependency vulnerability scanning (requires `SNYK_TOKEN` secret)
3. **ESLint** — code quality & style checks

## Docker Production Deployment

```bash
# 1. Build and start
docker compose up -d --build

# 2. Obtain SSL certificates (first time)
docker compose run --rm nginx certbot certonly --webroot \
    -w /usr/share/nginx/html \
    -d yourdomain.com

# 3. Restart nginx to load certificates
docker compose restart nginx
```

## Notes

- No Pug templates are used.
- The backend is API-only.
- The frontend and backend are intentionally separated for easier maintenance.
