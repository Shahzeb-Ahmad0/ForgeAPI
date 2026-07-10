# ForgeAPI

ForgeAPI is a full-stack platform that helps developers discover, browse, and explore public APIs. It provides a categorized API catalog, detailed per-API documentation pages, and secure session-based user authentication.

## Features

- Browse a catalog of public APIs with category, auth type, rating, and review count
- View detailed documentation for each individual API
- Secure signup/login/logout with session-based authentication (Passport.js)
- Server-side request validation using Joi schemas
- Centralized error handling with a custom error class for consistent API responses

## Tech Stack

**Frontend**
- React 19 (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Radix UI / shadcn components

**Backend**
- Node.js + Express 5
- MongoDB with Mongoose
- Passport.js (local strategy, session-based auth)
- Joi (request validation)

## Project Structure

```
ForgeAPI/
├── Backend/
│   ├── models/
│   │   ├── api.js       # API catalog schema + seed data connector
│   │   ├── user.js      # User schema (passport-local-mongoose)
│   │   └── init.js      # Seed data for the API catalog
│   ├── utils/
│   │   ├── ExpressError.js
│   │   └── joiSchema.js
│   ├── app.js            # Express app, routes, middleware
│   └── package.json
└── Frontend/
    └── ForgeAPI/
        ├── src/
        │   ├── pages/     # Route-level pages and page sections
        │   ├── components/
        │   ├── lib/
        │   └── utils/
        ├── vite.config.js
        └── package.json
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas)

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/`:

```
PORT=8000
DATABASE_URL=<your MongoDB connection string>
SESSION_SECRET=<a long random string>
CLIENT_URL=http://localhost:5173
```

Run the backend:

```bash
node app.js
```

> Note: the backend currently has no `start` script defined in `package.json` — run it directly with `node app.js`, or add `"start": "node app.js"` to the scripts section.

### Frontend Setup

```bash
cd Frontend/ForgeAPI
npm install
```

Create a `.env` file in `Frontend/ForgeAPI/`:

```
VITE_API_URL=http://localhost:8000
```

Run the frontend:

```bash
npm run dev
```

## API Overview

| Method | Endpoint         | Description                          |
|--------|------------------|----------------------------------------|
| POST   | `/api/signup`    | Register a new user (Joi-validated)   |
| POST   | `/api/login`     | Log in an existing user               |
| POST   | `/api/logout`    | Log out the current user              |
| GET    | `/api/auth`      | Check current authentication status   |
| GET    | `/api/dashboard` | Get the logged-in user's basic info   |
| GET    | `/api/home`      | Fetch the full list of catalog APIs   |
| POST   | `/api/:id`       | Fetch a single API's details by ID (requires auth) |

## Roadmap

- API rating and review system
- API collections / saved favorites
- Live API testing playground
- OAuth login
- Admin dashboard

## Author

**Shahzeb Ahmad**
