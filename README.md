# Muruga Jewellery - Fullstack (Static Frontend + Express + SQLite)

Quick scaffold to run the existing `index.html` with a simple Node.js backend and SQLite for persistence.

Prerequisites
- Node.js (14+)

Install & seed

```bash
cd d:\muruga-jewellery
npm install
npm run seed
```

Run server

```bash
# development (auto-restart)
npm run dev

# or production
npm start
```

Open http://localhost:3000 in your browser. The server serves `index.html` and exposes a small API:

- `GET /api/products` - list products
- `GET /api/rates` - current rates
- `POST /api/rates` - update rates (requires header `x-admin-key` matching `ADMIN_PASSKEY` env)
- `GET /api/orders` - list orders (admin only)
- `POST /api/orders` - create an order
- `POST /api/contact` - submit contact message

Notes
- Default admin passkey is provided via environment variable `ADMIN_PASSKEY`.
- SQLite file `data.sqlite` will be created in the project root.

Next steps I can do for you:
- Update `index.html` JS to call these API endpoints instead of localStorage.
- Add simple admin UI auth that talks to backend.
- Deploy steps for Heroku / Render / Vercel (serverful) or export a static build for Netlify with a serverless API.
