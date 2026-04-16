# Raihan WiFi Billing Management Server

A backend API for managing WiFi billing, users, clients, and dashboard analytics using Node.js, Express, TypeScript, MongoDB, JWT, and Zod.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Environment Variables](#environment-variables)
  - [Run Locally](#run-locally)
  - [Build](#build)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Middleware](#middleware)
- [Error Handling](#error-handling)
- [Notes](#notes)

## Features

- Authentication with JWT
- Role-based authorization (Admin, Employee)
- User management
- Client management and billing operations
- Dashboard statistics endpoint
- Request validation using Zod
- Centralized error handling
- MongoDB connection management

## Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB / Mongoose
- JSON Web Tokens
- Zod validation
- ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn installed
- MongoDB connection string for `DATABASE_URL`

### Install

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.example.com/database
JWT_ACCESS_SECRET=your-secret-key
JWT_ACCESS_EXPIRES=1d
```

### Run Locally

Start development mode with automatic reload:

```bash
npm run dev
```

Start the compiled production server:

```bash
npm run build
npm start
```

### Build

Compile the TypeScript source to JavaScript:

```bash
npm run build
```

## API Endpoints

All endpoints are prefixed with `/api/v1`.

### Auth

- `POST /api/v1/auth/login`
  - Authenticate a user and return a JWT token.

### Users

- `POST /api/v1/users`
  - Create a new user.
  - Requires `ADMIN` role.
- `GET /api/v1/users`
  - Get all users.
  - Requires `ADMIN` role.
- `PATCH /api/v1/users/:id`
  - Update a user by ID.
- `DELETE /api/v1/users/:id`
  - Delete a user by ID.

### Clients

- `GET /api/v1/clients/search`
  - Search for clients.
  - Requires `ADMIN` or `EMPLOYEE` role.
- `POST /api/v1/clients/:id/billing`
  - Add a billing month for a client.
  - Requires `ADMIN` or `EMPLOYEE` role.
- `PATCH /api/v1/clients/:id/billing/:month`
  - Update billing status for a specific month.
  - Requires `ADMIN` or `EMPLOYEE` role.
- `POST /api/v1/clients`
  - Create a new client.
  - Requires `ADMIN` role.
- `GET /api/v1/clients`
  - List all clients.
  - Requires `ADMIN` or `EMPLOYEE` role.
- `PATCH /api/v1/clients/:id`
  - Update client details.
  - Requires `ADMIN` role.
- `DELETE /api/v1/clients/:id`
  - Delete a client.
  - Requires `ADMIN` role.

### Dashboard

- `GET /api/v1/dashboard`
  - Get dashboard analytics and stats.
  - Requires `ADMIN` role.

### Health Check

- `GET /`
  - Returns a welcome message.

## Project Structure

- `src/app.ts` - Express app configuration and middleware.
- `src/server.ts` - Application bootstrap and listener.
- `src/config` - Database and environment configuration.
- `src/constants` - Global enums, messages, and role definitions.
- `src/middlewares` - Auth, validation, error handling, and not-found handlers.
- `src/modules` - Feature modules (auth, user, client, dashboard).
- `src/routes/index.ts` - Main route registration.
- `src/utils` - Utility helpers.

## Middleware

- `auth.middleware.ts` - JWT-based authentication guard.
- `role.middleware.ts` - Role-based authorization.
- `validate.middleware.ts` - Request validation using Zod schemas.
- `error.middleware.ts` - Centralized error formatting.
- `notFound.ts` - 404 handling for unknown routes.

## Error Handling

The app uses a global error handler and a `Not Found` handler.
Validation errors, authentication errors, and request issues are surfaced with structured JSON responses.

## Notes

- The database connection is established before the server starts.
- Environment validation is enforced on startup using Zod.
- Use a strong secret for `JWT_ACCESS_SECRET`.
- Update `JWT_ACCESS_EXPIRES` as needed for your token lifetime.
