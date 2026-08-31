# ScaleSync — Architecture

AI-skills education platform for engineering college students and working
professionals. This document records the v1 architecture decisions and the
project structure they produced.

## Decisions

| Area | Decision |
|---|---|
| Audience | Both students and professionals from day one, one shared course catalog |
| Learning model | Hybrid — self-paced modules/lessons, cohorts optional on top |
| AI scope | Traditional LMS now; content teaches AI skills, platform itself has no AI features yet |
| Stack | Next.js 16 (App Router, TypeScript), single full-stack app |
| Database | PostgreSQL, via Prisma ORM 6 |
| Auth | Auth.js (NextAuth v5): email/password (Credentials) + Google OAuth, JWT sessions |
| Monetization | Free for v1; no payment gateway wired in yet |
| Content authoring | In-app admin dashboard (role: ADMIN), stored in Postgres |
| Media | Text/PDF/slides only for v1, no video pipeline |
| College onboarding | Admin-managed (matches the existing high-touch, lead-gen sales motion) |
| Deploy target | Vercel (later); local dev runs against a native Postgres install, no Docker |
| Legacy content | Existing static marketing pages (leads dashboard, city pitch decks) moved to `/marketing`, preserved as-is |

## Data model

`prisma/schema.prisma` is the source of truth. Summary:

- **Auth**: `User`, `Account`, `Session`, `VerificationToken` (Auth.js adapter shape)
- **Org structure**: `College` → `Cohort` → `Enrollment`
- **Content**: `Course` → `Module` → `Lesson` → `Quiz` → `QuizQuestion`
- **Progress**: `Enrollment`, `LessonProgress`, `QuizAttempt`, `Certificate`

`User.role` is `STUDENT | PROFESSIONAL | ADMIN`. `Course.audience` tags a
course as `STUDENT | PROFESSIONAL | BOTH` so the same catalog serves both
segments without separate platforms.

## Route structure

```
app/
  page.tsx                    marketing home (public)
  courses/page.tsx            public course catalog
  courses/[slug]/page.tsx     public course detail + enroll
  (auth)/login, register      sign-in / sign-up
  (app)/                      auth-gated — layout redirects to /login if no session
    dashboard/page.tsx        learner's enrolled courses
    learn/[slug]/page.tsx     course player (gated on enrollment)
  (admin)/                    auth + role-gated — layout redirects non-admins to /dashboard
    admin/page.tsx            overview (course/user/college counts)
  api/auth/[...nextauth]/     Auth.js route handler
  actions/                    server actions (registerUser, loginWithCredentials, enrollInCourse)
marketing/                    legacy static HTML (leads dashboard, pitch decks) — untouched, not part of the app
```

Each page performs its own session check even inside a gated layout — the
layout guard alone isn't sufficient, since a page can render before the
layout's redirect takes effect (hit during scaffolding: `/dashboard` threw on
a null session under a bare `session!.user`).

Route protection is done via per-layout/per-page checks (`auth()` +
`redirect()`), not `proxy.ts` — Next 16 renamed `middleware.ts` to `proxy.ts`,
but Auth.js's own docs are explicit that proxy-based checks are only
"optimistic" and must not be the sole authorization mechanism. Skipped for
now; add an optimistic `proxy.ts` redirect later only if the extra round-trip
before hitting a gated page becomes worth it.

## Brand

Reuses ScaleYukti's existing palette (dark navy `#1B2A38` background, orange
`#F37021` accent), wired as Tailwind v4 `@theme` tokens in `app/globals.css`
(`brand-navy`, `brand-orange`, `brand-border`, `brand-muted`).

## Local development

No Docker. Requires a local Postgres (this machine already runs
`postgresql@17` via `brew services`).

```bash
cp .env.example .env        # already done; fill in AUTH_GOOGLE_ID/SECRET to enable Google sign-in
npm install
npx prisma migrate dev      # applies prisma/migrations/, already run
npx prisma db seed          # creates admin@scalesync.ai / changeme123 + one sample course
npm run dev                 # http://localhost:3000
```

## Deliberately deferred (not built yet)

- Payments (Razorpay) — no `Order`/pricing fields; add when monetization starts.
- Video hosting — lessons are text/PDF only.
- Self-serve college onboarding — admin creates colleges/cohorts directly in Postgres/admin UI for now.
- Admin CRUD UI for courses/colleges/cohorts — `/admin` only shows counts today; full management screens are the next build phase.
- AI-native features (tutor, personalization) — schema has no seam for this yet by design; revisit once the traditional LMS ships.
