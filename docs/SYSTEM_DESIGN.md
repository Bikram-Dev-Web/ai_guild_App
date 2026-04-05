# NovaNews – AI-Enhanced Intelligence Portal

## 1) High-Level Architecture (Text Diagram)

```txt
┌────────────────────────────┐
│        React Frontend      │
│  - Auth, Feed, Library UI  │
│  - Search/Filters          │
│  - "Summarize" action      │
└──────────────┬─────────────┘
               │ HTTPS (JWT)
               ▼
┌────────────────────────────┐
│      Express API Layer     │
│ Routes → Controllers →     │
│ Services → Prisma          │
└───────┬───────────┬────────┘
        │           │
        │           │
        ▼           ▼
┌──────────────┐  ┌──────────────────┐
│ PostgreSQL   │  │ External APIs    │
│ Users        │  │ - NewsAPI        │
│ SavedArticles│  │ - OpenAI/Gemini  │
│ Summaries    │  └──────────────────┘
└──────────────┘
```

### Why this architecture?
- **Clear boundaries**: frontend only handles UX; backend handles auth, API keys, persistence.
- **Scalable backend design**: route/controller/service layering avoids business logic in routes.
- **Security**: LLM and News API keys stay server-side.
- **Extensibility**: easy to add recommendation models, queues, or microservices later.

---

## 2) Recommended Folder Structure

```txt
novanews/
├─ backend/
│  ├─ prisma/
│  │  └─ schema.prisma
│  ├─ src/
│  │  ├─ config/
│  │  ├─ controllers/
│  │  ├─ middleware/
│  │  ├─ routes/
│  │  ├─ services/
│  │  ├─ utils/
│  │  ├─ app.js
│  │  └─ server.js
│  ├─ .env.example
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ api/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ pages/
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  ├─ index.html
│  └─ package.json
└─ docs/
   └─ SYSTEM_DESIGN.md
```

---

## 3) Data Flow

### A. Login Flow
1. User submits email/password on frontend.
2. Frontend calls `POST /api/auth/login`.
3. Backend validates credentials, returns JWT.
4. Frontend stores JWT (HTTP-only cookie recommended in production).
5. JWT is sent on protected requests.

### B. News Feed Flow
1. User loads home page with search/category.
2. Frontend calls `GET /api/news?...`.
3. Backend fetches from News API and normalizes response.
4. Frontend renders cards.

### C. AI Summary Flow
1. User clicks **Summarize** on an article.
2. Frontend sends article metadata to `POST /api/summaries`.
3. Backend checks DB cache (`Summary` table by article URL + model).
4. If cached: return immediately.
5. If not: call LLM API, store summary, return result.

### D. Save Article Flow
1. User clicks **Save**.
2. Frontend calls `POST /api/library/articles`.
3. Backend links article to current user.
4. `GET /api/library/articles` returns user’s library.

---

## 4) Step-by-Step Build Plan

## Phase 1 (Day 1): Foundation
- Initialize monorepo (`backend`, `frontend`, `docs`).
- Set up Express + Prisma + PostgreSQL connection.
- Define schema and run first migration.
- Create health endpoint and basic error middleware.

## Phase 2 (Day 2): Authentication
- Implement register/login with hashed password (bcrypt).
- Add JWT signing and auth middleware.
- Protect library and summary endpoints.

## Phase 3 (Day 3): News Integration
- Build news service around News API.
- Add `search`, `category`, and `pageSize` query support.
- Create frontend feed page and card grid.

## Phase 4 (Day 4): AI Summarization
- Build summary endpoint and service.
- Add cache lookup before LLM call.
- Add summarize button and loading/error states on each card.

## Phase 5 (Day 5): User Library
- Save/bookmark article endpoints.
- Build My Library page per user.

## Phase 6 (Day 6): Hardening + DX
- Input validation, rate limiting, logging.
- Add unit/integration tests.
- Docker compose (optional) for one-command local boot.

---

## 5) Database Schema

### Tables

#### User
- `id` (UUID, PK)
- `email` (unique)
- `passwordHash` (nullable for OAuth-only users)
- `googleId` (nullable, unique)
- `name` (nullable)
- `createdAt`, `updatedAt`

#### Article
- `id` (UUID, PK)
- `externalUrl` (unique)
- `title`
- `description`
- `imageUrl` (nullable)
- `sourceName` (nullable)
- `publishedAt` (nullable)
- `createdAt`, `updatedAt`

#### SavedArticle
- `id` (UUID, PK)
- `userId` (FK -> User)
- `articleId` (FK -> Article)
- `createdAt`
- unique composite: (`userId`, `articleId`)

#### Summary
- `id` (UUID, PK)
- `articleId` (FK -> Article)
- `model` (e.g. `gpt-4o-mini`)
- `summaryText`
- `createdByUserId` (FK -> User, nullable)
- `createdAt`
- unique composite: (`articleId`, `model`)

### Relationships
- One `User` → many `SavedArticle`
- One `Article` → many `SavedArticle`
- One `Article` → many `Summary`
- One `User` → many `Summary` (optional)

---

## 6) REST API Design

### Auth
- `POST /api/auth/register`
  - Request: `{ email, password, name? }`
  - Response: `{ token, user }`
- `POST /api/auth/login`
  - Request: `{ email, password }`
  - Response: `{ token, user }`
- `GET /api/auth/me`
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ user }`

### News
- `GET /api/news?query=ai&category=technology&pageSize=20`
  - Response: `{ articles: [...], totalResults }`

### Summaries
- `POST /api/summaries`
  - Request: `{ article: { url, title, description, imageUrl, sourceName, publishedAt }, model? }`
  - Response: `{ articleId, summary, cached, model }`

### Library
- `POST /api/library/articles`
  - Auth required
  - Request: `{ article }`
  - Response: `{ saved: true }`
- `GET /api/library/articles`
  - Auth required
  - Response: `{ items: [...] }`

---

## 7) Best Practices

### Performance
- Cache summaries in DB by article URL + model.
- Add short-lived in-memory cache for news requests.
- Set request timeout + retries for News API.
- Use pagination and `pageSize` limits.

### Security
- Never expose external API keys to frontend.
- Hash passwords with bcrypt.
- Use JWT expiry and refresh strategy.
- Validate all inputs (zod/joi/express-validator).
- Enable CORS allowlist + Helmet + rate limiting.

### Clean Code
- Keep controllers thin; put logic in services.
- Use shared response/error format.
- Centralize env validation in config.
- Keep DTO shapes explicit for request/response.

---

## 8) Local Run (target)

### Backend
1. `cd backend`
2. `cp .env.example .env` and fill keys.
3. `npm install`
4. `npx prisma migrate dev`
5. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

You then get a local MVP that can authenticate, fetch news, summarize, and save articles.
