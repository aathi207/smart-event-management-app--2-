# Gatherly — Smart Event Management Platform

A unified event command center for hackathons, tech fests and conferences. It brings participant access, check-in, team profiles, announcements, judging and live rankings into one responsive workspace.

## Run locally

Requirements: Node.js 24 LTS and npm. The application uses one repository and one Express server.

```text
npm install
npm run seed
npm run dev
```

Open `http://localhost:5173` in development. For production:

```text
npm run build
npm start
```

The production server serves the built client and API on `PORT` (default `3000`). First launch creates demo data automatically when the store is empty. Copy `.env.example` to `.env` to customize secrets and demo passwords. Never commit `.env`.

## Demo accounts

| Role | Email | Default password |
|---|---|---|
| Organizer | organizer@gatherly.dev | organizer-demo-2026 |
| Judge | judge@gatherly.dev | judge-demo-2026 |
| Participant | participant@gatherly.dev | participant-demo-2026 |

Change the demo passwords using the corresponding environment variables before exposing the application. These are local demonstration credentials only.

## Features in this starter

- Cookie-backed sign-in, scrypt password hashing and server-side role guards.
- Participant QR pass generation and organizer manual check-in with duplicate protection.
- Participant team profile creation and skill/interest data.
- Organizer announcements with category tags and live SSE feed.
- Judge scoring with bounded rubric fields, score edits and a score audit trail.
- Live aggregate leaderboard and organizer attendance metrics.
- Responsive role-based navigation and reduced-motion support.

## Architecture

See [`docs/architecture.md`](docs/architecture.md) for system diagrams, role flows and low-fidelity wireframes. Shared Zod schemas live in `shared/`; Express routes and the JSON repository are in `server/`; the React application is in `client/`.

## Quality commands

```text
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Playwright browser binaries may need `npx playwright install` on a fresh machine. E2E uses a local server at port 3000.

## Security notes and limitations

This is a demonstration starter, not a production-ready event service. Sessions are held in process memory and therefore reset on restart; multi-instance deployment needs a shared session store. The JSON repository is suitable for a single process, not concurrent multi-instance writes. Production should use HTTPS, a strong unique `SESSION_SECRET`, secure cookie settings and a persistent store. The current CSRF guard validates same-origin requests when an Origin header is present; a production deployment should add a synchronizer/double-submit CSRF token. QR camera scanning, full team join-request workflows, judge assignment, rubric administration and per-user profile editing are extension points rather than complete features in this starter.

User-provided content is rendered as React text (not HTML). API payloads are size-limited and validated with Zod; login, check-in and scoring have rate limits. Helmet configures a restrictive content security policy.

## Accessibility

Semantic landmarks, labelled controls, visible keyboard focus, skip link, status announcements and reduced-motion preferences are included. Camera-free manual check-in is supported. Run axe/keyboard checks before production release; automated accessibility coverage is not yet complete.

## Deployment

The included Dockerfile targets Cloud Run-compatible container hosting. Vercel is suitable for the static client, but this project also needs a persistent Node server for Express, cookies, JSON persistence and SSE; deploy the server separately and configure the client API origin/proxy accordingly. A single-origin Node deployment is the simplest supported path.
