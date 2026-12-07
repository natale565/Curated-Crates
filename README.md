# Curated Crates

Curated Crates is a lifestyle subscription service that delivers handpicked, premium items on your schedule. Browse coffee, snack, wine, grooming, beauty and pet boxes, choose monthly or quarterly delivery, check out with Stripe, and manage your subscriptions from a personal dashboard.

![Demo](./client/public/images/9a1b8i.gif)

## Features

- Browse subscription boxes and choose a delivery frequency
- Persistent shopping cart (saved in IndexedDB, survives reloads)
- Account sign-up and sign-in with JWT authentication
- Stripe Checkout (test mode)
- Order dashboard where you can pause or reactivate subscriptions

## Tech stack

| Layer    | Tools                                              |
| -------- | -------------------------------------------------- |
| Frontend | React 18, Vite, Material UI, Apollo Client, React Router |
| API      | Node.js, Express, Apollo Server (GraphQL)          |
| Data     | MongoDB, Mongoose                                  |
| Payments | Stripe Checkout                                    |
| Hosting  | Vercel (static site + serverless GraphQL function) |

## Project structure

```
api/graphql.js      Vercel serverless entry point for the GraphQL API
client/             React app (Vite)
  src/components/   Reusable UI (navbar, cart drawer, product card, auth form…)
  src/pages/        Route-level pages
  src/theme/        Shared Material UI theme (colors, typography)
  src/utils/        Apollo client, auth helpers, global cart state, GraphQL operations
server/             Express + Apollo Server
  app.js            Builds the Express app (shared by local server and Vercel)
  models/           Mongoose models
  schemas/          GraphQL type definitions and resolvers
  seeders/          Sample data
vercel.json         Vercel build and routing config
```

## Running locally

Requirements: Node 20+ and MongoDB running locally (or an Atlas connection string).

```bash
npm install                     # installs root, server and client dependencies
cp server/.env.example server/.env   # then fill in the values
npm run seed                    # load sample boxes and test users
npm run develop                 # API on :3001, web app on :5173
```

Seeded test accounts: `john@test.com` and `jane@test.com`, password `password123`.

Other scripts: `npm test` (unit tests), `npm run lint`, `npm run build`.

### Environment variables

| Name                | Purpose                                      |
| ------------------- | -------------------------------------------- |
| `MONGODB_URI`       | MongoDB connection string                    |
| `JWT_SECRET`        | Secret used to sign login tokens             |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_…` for test mode) |

## Deploying to Vercel

1. Import the repository in Vercel (or run `vercel` from the project root). The settings in `vercel.json` handle the build.
2. Add `MONGODB_URI` (MongoDB Atlas), `JWT_SECRET` and `STRIPE_SECRET_KEY` under **Project Settings → Environment Variables**.
3. In MongoDB Atlas, allow connections from Vercel (Network Access → `0.0.0.0/0`, since Vercel functions don't have fixed IPs).
4. Deploy. The React app is served as static files and the API runs as a serverless function at `/graphql`.

## Team

- Chris Natale ([@natale565](https://github.com/natale565))
- Joshua Robertson ([@JMRobertson89](https://github.com/JMRobertson89))
- Scott Reynolds ([@scottreynolds6294](https://github.com/scottreynolds6294))
- Seth Valentine ([@Sethav123](https://github.com/Sethav123))
