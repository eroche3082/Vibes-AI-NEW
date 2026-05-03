# Threat Model

## Project Overview

Vibra AI is a React/Vite and Express/Node.js music festival companion platform. It exposes public API routes for festival data, user profile records, tickets, designs, experiences, videos, AI assistants, travel/event data, Printify merchandise creation, Mux video ingestion, and Stripe payments. PostgreSQL/Drizzle code exists, but the current production export uses an in-memory storage implementation in `server/storage.ts`.

The frontend uses Firebase Authentication for user sign-in state, but the Express API is the authoritative production boundary for data mutation, payments, external-service credentials, and third-party API calls. Production traffic is assumed to use platform TLS, and `NODE_ENV` is assumed to be `production`.

## Assets

- **User accounts and profile data** -- usernames, emails, profile data, tickets, designs, experiences, videos, and payment records.
- **Payment and subscription state** -- Stripe payment intents, payment records, products, subscription status, and related metadata.
- **Application and third-party secrets** -- Stripe secret key, Mux credentials, Google/Gemini/Vertex API keys, RapidAPI key, Printify bearer token, database URL, and Firebase configuration.
- **External service accounts and spend** -- Google AI/Cloud APIs, Printify shops/orders/products, Stripe account operations, Mux assets, and RapidAPI quota.
- **Administrative functions and operational health data** -- admin UI, Stripe plan setup, deployment/health endpoints, and test/verification endpoints.

## Trust Boundaries

- **Browser to Express API** -- all `/api/*` requests come from an untrusted client and must be authenticated and authorized server-side before accessing user data, mutating records, invoking external services, or changing payment state.
- **Frontend Firebase Auth to backend authorization** -- Firebase sign-in state in the browser is not sufficient for backend authorization; the server must verify Firebase ID tokens or an equivalent session for protected APIs.
- **Express API to storage** -- route parameters and JSON bodies cross into storage methods and must be validated and scoped to the authenticated principal.
- **Express API to external services** -- server routes proxy user-controlled inputs to Google/Gemini, Mux, RapidAPI, Printify, and Stripe. The server must protect credentials, limit resource use, and validate any user-supplied URLs or identifiers used by third parties.
- **Public to admin/operational surfaces** -- admin UI routes and operational endpoints must not rely on client-side checks or placeholder allowlists for sensitive operations.
- **Webhook providers to Express** -- Stripe webhooks must be verified using provider signatures before mutating local payment state.

## Scan Anchors

- **Production entry points:** `server/index.ts`, `server/routes.ts`, `server/storage.ts`, `server/db.ts`, `client/src/App.tsx`, `client/src/lib/firebase.ts`.
- **Highest-risk code areas:** authentication/authorization gaps in `server/routes.ts`; Stripe endpoints in `server/routes.ts`; external service wrappers in `server/vertexAI.ts`, `server/printifyService.ts`, `server/mux.ts`, `server/rapidApiService.ts`; admin UI in `client/src/pages/admin.tsx`.
- **Public surfaces:** most GET festival/video/product/AI/search endpoints may be public if intentionally read-only, but user-specific reads and all creates/updates/deletes/payments/external-service mutations require server-side auth.
- **Dev-only areas:** root-level API check scripts, verification scripts, `server/routes.backup.ts`, local reports, attached assets, and test pages should be ignored unless they are imported by production entry points or reachable in the production bundle.
- **Assumptions:** mockup sandbox and development-only tooling are not deployed to production; platform TLS terminates client/server traffic; production `NODE_ENV` is set to `production`.

## Threat Categories

### Spoofing

Firebase Auth provides browser sign-in, but the Express API must independently verify every protected request. Without server-side token/session validation, attackers can impersonate any user by choosing path or body IDs and can reach admin-like server operations directly.

### Tampering

Client-controlled request bodies can create or update festivals, tickets, designs, experiences, videos, map locations, products, Printify products, and payment records. Sensitive mutations must enforce authenticated ownership/role checks and must not trust client-supplied prices, user IDs, payment status, or external service identifiers.

### Information Disclosure

User-specific API routes must only return data for the authenticated user. Secrets must not be hardcoded in production source or logged. Health, verification, and error responses should not expose stack details, provider error bodies, credential status, or operational metadata to unauthenticated users.

### Denial of Service

AI, speech, image, video ingestion, Stripe, Printify, and RapidAPI routes can trigger expensive third-party calls. Public endpoints that invoke paid services must enforce authentication, request size limits, rate limits, timeouts, and input validation.

### Elevation of Privilege

Admin features, payment confirmation, product creation, map/video deletion, and external account management must be enforced server-side. Client-only admin checks, unsigned webhooks, and unauthenticated external-service mutation endpoints can let ordinary or unauthenticated users perform privileged actions.
