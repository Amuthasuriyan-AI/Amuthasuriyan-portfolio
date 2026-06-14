# Backend - Portfolio API

Prereqs: Node.js, npm, MongoDB Atlas account

1. Install dependencies

```bash
cd backend
npm install
```

2. Create `.env` from `.env.example` and set `MONGODB_URI` and `JWT_SECRET`.

3. Create initial admin user (one-time):

Start server then POST to `/api/auth/register` with JSON `{ "name":"Admin","email":"you@example.com","password":"strongpass" }`.

4. Run server

```bash
npm run dev
```

API endpoints:

- `POST /api/auth/login` {email,password} -> { token }
- `POST /api/auth/register` optional
- `GET /api/projects`
- `POST /api/projects` (protected)
- `PUT /api/projects/:id` (protected)
- `DELETE /api/projects/:id` (protected)
- `GET /api/certifications`
- `POST /api/certifications` (protected)
- `GET /api/messages` (protected)
- `POST /api/messages` (contact form)

Deployment:

- Use MongoDB Atlas for DB.
- Deploy backend to Render or Railway; set environment variables `MONGODB_URI` and `JWT_SECRET`.
- Serve frontend static files from the backend or deploy frontend separately to Vercel/Netlify.
