# Campus Notify — frontend

Production-style React UI for the **Campus Notifications Microservice**: a priority inbox for placement drives, exam results, and campus events.

## Stack

- React (Vite)
- Material UI
- React Router
- Axios (ready for API wiring)
- Framer Motion (subtle motion)
- Mock data + `localStorage` for theme and read state

## Setup

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start Vite dev server    |
| `npm run build`| Production build to `dist` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint                   |

## Backend later

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your API origin. The service layer in `src/services/notificationService.js` will call:

- `GET /api/notifications`
- `GET /api/priority?n=…`
- `PATCH /api/notifications/:id/read`

Without `VITE_API_BASE_URL`, the app uses mock data and simulated latency.

## Project layout

- `src/data/` — seed notifications
- `src/services/` — API-shaped notification service
- `src/utils/` — priority sort, time formatting, CSV export
- `src/components/` — shared UI
- `src/pages/` — Dashboard (`/`) and full list (`/notifications`)
