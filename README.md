# The Matchday

The Matchday is a refined football fixture and seat-reservation experience. Guests can explore venues and matches, select seats, and reserve them through a clear, account-based booking flow. Administrators can manage fixtures after their access has been approved.

## Features

- Browse fixtures and venue details.
- Create user accounts and request administrator access.
- Manage fixtures with an approved administrator account.
- Review seat availability and reserve up to six seats per fixture.
- Reset account passwords through a time-limited email link.

Reservations currently do not collect payment. Integrate a payment provider before offering tickets for sale.

## Requirements

- Node.js 26.14 or later.
- pnpm 12.25.1.
- MongoDB, either running locally or through Docker Compose.

## Configure and run

Install workspace dependencies:

```sh
pnpm install
```

Create the backend environment file:

```sh
cp backend/.env.example backend/.env
```

Set a strong `JWT_SECRET` and configure the email sender credentials. Password-reset and administrator-approval emails also require the correct `CLIENT_URL`, `BACKEND_URL`, and `EMAIL_TO` values. Do not commit credentials or production secrets.

To run the application directly, ensure MongoDB is available at the `MONGO_URI` configured in `backend/.env`, then start both services:

```sh
pnpm dev
```

The frontend is served at `http://localhost:5173`, and the backend API is served at `http://localhost:5000`.

Alternatively, run the development stack with Docker Compose:

```sh
docker compose up --build
```

Docker Compose starts MongoDB, the backend, and the frontend. The database is persisted in the `mongo_data` volume.

## Workspace commands

| Command             | Purpose                                             |
| ------------------- | --------------------------------------------------- |
| `pnpm dev`          | Start the frontend and backend development servers. |
| `pnpm build`        | Build both workspace packages.                      |
| `pnpm lint`         | Lint the frontend and backend.                      |
| `pnpm test`         | Run the backend password-hashing tests.             |
| `pnpm dev:backend`  | Start only the backend development server.          |
| `pnpm dev:frontend` | Start only the frontend development server.         |

## Account security

Passwords are hashed with Argon2id. Password-reset links are single-use, expire after one hour, and invalidate existing sessions when a password is changed. Reset emails use the server-side email configuration; no laptop-specific paths or credentials are required.

## Frontend guide

For frontend-specific development notes, see [frontend/README.md](./frontend/README.md).
