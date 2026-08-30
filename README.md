# ScaleSync

AI-skills education platform for engineering college students and working
professionals. See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the full
architecture and decisions.

## Local development (no Docker)

Requires a local PostgreSQL server.

```bash
brew install postgresql@17          # if you don't already have Postgres
brew services start postgresql@17
createdb scalesync_dev

cp .env.example .env                # fill in AUTH_GOOGLE_ID/SECRET to enable Google sign-in
npm install
npx prisma migrate dev
npx prisma db seed                  # creates admin@scalesync.ai / changeme123 + one sample course
npm run dev                         # http://localhost:3000
```

## Legacy content

`/marketing` holds the original static lead-generation site (college leads
dashboard, city pitch decks) that used to be this repo's GitHub Pages
homepage. It's kept for reference and isn't part of the Next.js app.
