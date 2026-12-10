# Snaptio

Snaptio is a free online video downloader built with Next.js. Paste a link from
TikTok, X (Twitter), Instagram, Facebook, or Pinterest, preview the video, pick a
format, and download it — no watermark, no waiting. YouTube support is currently
disabled.

The app also includes user accounts, a paginated download history, real-time
progress over WebSocket, a blog, a developer page, and legal pages.

> **Note:** this repository is the **frontend only**. It expects the Snaptio
> REST API and WebSocket backend to be running separately.

## Features

- **Multi-platform downloads** — TikTok, X/Twitter, Instagram, Facebook and
  Pinterest.
- **Video preview** — title, thumbnail and duration are fetched before you
  download.
- **Format selection** — MP4 in the available qualities or audio-only M4A.
  Supports both direct links and server-side merge for high-quality streams.
- **Live progress** — percentage, speed and ETA streamed over WebSocket, with
  cancel support and a REST polling fallback.
- **Accounts** — register, email OTP verification, login, forgot/reset password.
  Authentication uses httpOnly cookies with CSRF protection and automatic token
  refresh.
- **Download history** — paginated history for signed-in users, with per-item
  deletion.
- **NSFW detection** — backend check with a blurred confirmation overlay.
- **Content pages** — blog, developer profile, privacy policy, terms and DMCA.
- **Modern UI** — responsive glassmorphism design, dark/light theme, Arabic
  typography (Noto Kufi Arabic), SEO metadata, JSON-LD, sitemap and robots.

## Tech stack

| Area        | Technology                          |
| ----------- | ----------------------------------- |
| Framework   | Next.js 16 (App Router)             |
| UI          | React 19, Tailwind CSS 4, lucide-react, Sonner |
| State/data  | Zustand, TanStack Query, Axios      |
| Editor      | BlockNote (blog article editor)     |
| Realtime    | Native WebSocket                    |
| Language    | TypeScript                          |

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm
- The Snaptio backend API running (defaults to `http://localhost:5000`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/aymn-12/frontend.git
cd frontend

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

Copy `.env.example` to `.env.local` and adjust the values:

| Variable              | Description                    | Default                        |
| --------------------- | ------------------------------ | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | Base URL of the REST API       | `http://localhost:5000/api/v1` |
| `NEXT_PUBLIC_WS_URL`  | Base URL of the WebSocket server | `ws://localhost:5000`        |

Both variables are public and are inlined into the client bundle at build time,
so they must be set before `npm run build`.

### Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Run the production build     |
| `npm run lint`  | Run ESLint                   |

## Project structure

```text
src/
├─ app/
│  ├─ (app)/          # Main site: home, history, blog, developer, legal pages
│  ├─ (auth)/         # Login, register, verify email, forgot password
│  ├─ layout.tsx      # Fonts, metadata, JSON-LD and providers
│  ├─ robots.ts
│  └─ sitemap.ts
├─ components/
│  ├─ downloader/     # URL input, video info, format selector, progress, NSFW overlay
│  ├─ AdSlot.tsx
│  ├─ ArticleEditor.tsx
│  └─ Logo.tsx
├─ lib/               # Axios client, WebSocket helper, providers, NSFW check, cache
└─ store/             # Zustand auth and download stores
```

## Backend contract

The frontend talks to a REST API at `NEXT_PUBLIC_API_URL` (default
`/api/v1`). Requests are sent with credentials; a `X-CSRF-Token` header is read
from the `csrf-token` cookie. A `401` response is retried once through
`POST /auth/refresh-token`.

Main endpoints used:

- **Auth:** `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me`,
  `/auth/verify-email`, `/auth/resend-otp`, `/auth/forgot-password`,
  `/auth/reset-password`, `/auth/refresh-token`, `/auth/csrf-token`
- **Downloads:** `/download/info`, `/download/start`, `/download/process-async`,
  `/download/progress/:taskId`, `/download/cancel/:taskId`,
  `/download/check-nsfw`
- **Users:** `/users/history`

Progress is delivered over a WebSocket at `${NEXT_PUBLIC_WS_URL}/ws`. On open the
client sends `{ "type": "auth", "token": "..." }` and receives `progress`,
`done`, and `failed` events.

## Deployment

The app is designed to be deployed on [Vercel](https://vercel.com):

1. Import the repository and let Vercel detect Next.js.
2. Add `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_WS_URL` to the project's
   environment variables (use `https://` and `wss://` in production).
3. Deploy.

Make sure the backend allows the deployed origin for CORS and cookies, and that
the WebSocket server is reachable over TLS.

## Disclaimer

Snaptio is not affiliated with TikTok, X, Instagram, Facebook, Pinterest, or
YouTube. Download only content you own or have permission to save, and respect
each platform's terms of service and your local copyright laws.
