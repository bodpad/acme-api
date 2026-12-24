# acme-api

Orders and customers API behind the Acme Widgets shop and mobile app.

```bash
npm install
npm start      # http://localhost:4000
npm test
```

## Local setup

1. Start Postgres: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:16`
2. Copy `.env.example` to `.env` and adjust if needed.
3. Create the tables: `psql $DATABASE_URL -f db/schema.sql`

## Environment variables

| Name | Default | What it is |
|------|---------|------------|
| `PORT` | `4000` | HTTP port |
| `DATABASE_URL` | — | Postgres connection string, required |

## Endpoints

- `GET /health`
- `GET /orders?page=&limit=` — newest first, at most 100 per page
- `GET /orders/:id`, `POST /orders`
- `GET /customers/:id`, `POST /customers`
