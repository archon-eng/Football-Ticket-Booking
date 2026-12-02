# The Matchday Frontend

The Matchday frontend is a React and TypeScript application for exploring football fixtures, venues, and seat reservations.

## Development

From the repository root, start the frontend and backend together:

```sh
pnpm dev
```

To start only the frontend:

```sh
pnpm dev:frontend
```

The Vite development server runs at `http://localhost:5173` and proxies API and Socket.IO requests to the backend. For full functionality, ensure the backend and MongoDB are also running.

For setup, configuration, and workspace commands, see the [project README](../README.md).
