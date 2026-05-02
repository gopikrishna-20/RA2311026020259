# Campus Notifications Microservice — Backend

Node.js + Express API that authenticates against the evaluation auth service, pulls notifications from the external campus API, applies priority ranking, and tracks read/unread in memory.

## Setup

1. Copy environment file:

   ```bash
   cd backend
   cp .env.example .env
   ```

2. Edit `.env` with your evaluator credentials (never commit `.env`).

3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

Default port: **5000** (`PORT` in `.env`).

## Scripts

| Command        | Description                |
| -------------- | -------------------------- |
| `npm run dev`  | `nodemon src/server.js`    |
| `npm start`    | `node src/server.js`       |

## API

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET | `/api/health` | Health check |
| GET | `/api/notifications` | All notifications + `read` flags |
| GET | `/api/priority?n=10` | Top **unread**, priority sorted (`n` clamped 1–100) |
| PATCH | `/api/notifications/:id/read` | Mark one as read |
| DELETE | `/api/notifications/read` | Clear read state |

## Frontend

Point the React app at this server:

```
VITE_API_BASE_URL=http://localhost:5000
```

Priority weights: Placement (3), Result (2), Event (1); tie-break newest `createdAt` first.

### Live evaluation APIs

The backend defaults to Afford evaluation hosts (still overridable with env):

| Purpose | Method | Default URL |
|---------|--------|-------------|
| Token | POST | `http://20.244.56.144/evaluation-service/auth` |
| Notifications | GET + Bearer | `http://20.207.122.201/evaluation-service/notifications` |

Auth body matches the portal: `email`, `name`, `rollNo`, `accessCode`, `clientID`, `clientSecret`.

### Auth note

The evaluation auth API may return `expires_in` as a **Unix timestamp in seconds** (when the JWT expires), not a short TTL. `authService` detects that automatically so tokens refresh at the correct time.

If the auth host is temporarily unreachable but you already fetched a short-lived token with curl, you can start the API with:

```
EVALUATION_ACCESS_TOKEN=<access_token>
EVALUATION_TOKEN_EXPIRES_IN=<expires_in from auth response>
```

`EVALUATION_TOKEN_EXPIRES_IN` is optional for JWT tokens because the backend can read the token `exp` claim. Remove the fallback token after the auth endpoint is reachable again.

Do not commit `.env` or paste `clientSecret` into public channels.
